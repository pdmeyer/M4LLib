/**
 * M4LLib - A utility library for Max for Live (M4L) operations
 * 
 * This class provides static methods for interacting with Ableton Live's API,
 * managing MIDI clips, tracks, and clip slots. It handles common operations
 * like creating MIDI clips, adding notes, and managing track resources.
 * 
 * @class M4LLib
 * @static
 * @since 1.0.0
 */

// Import error handling system using Max for Live require
const M4LLibErrors = require('./m4l-errors.js');

"use strict";

class M4LLib {
    /**
     * Creates a new M4LLib instance
     * Note: This class contains only static methods and is not meant to be instantiated
     * 
     * @constructor
     * @private
     * @throws {Error} Always throws an error - this class cannot be instantiated
     */
    constructor() {
        throw new Error('M4LLib is a utility class and cannot be instantiated. Use static methods directly: M4LLib.methodName()');
    }

    //properties of all objects that can be queried with basic JS syntax (object.property)
    static LiveApiProperties = ['children', 'id', 'info', 'path', 'mode', 'patcher', 'property', 'proptype', 'type', 'unquotedpath'];

    //properties that are only accessible under certain conditions
    static ConditionalProperties = {
        'value_items': {
            'DeviceParameter': {
                'condition': (object) => {return object.get('is_quantized') == 1}
            }
        }
    };

    // ========================================================================
    // LIVE API UTILITIES
    // ========================================================================
    

    /**
     * Parses and normalizes various ID formats to a consistent format
     * 
     * @static
     * @param {string|number|Array} id - The ID to parse (can be string, number, or array)
     * @returns {number} The numeric ID
     * @throws {M4LLibError} If the id parameter is invalid, cannot be parsed, or the operation fails
     * 
     * @example
     * M4LLib.conformId("id 123");     // Returns: 123
     * M4LLib.conformId(123);          // Returns: 123
     * M4LLib.conformId(["id", 123]);  // Returns: 123
     * M4LLib.conformId([123]);        // Returns: 123
     */
    static conformId(id) {
        const methodName = 'M4LLib.conformId';

        // Handle null/undefined values explicitly
        if (id === null || id === undefined) {
            throw new M4LLibErrors.M4LLibError(
                'ID parameter cannot be null or undefined',
                'VALIDATION_ERROR',
                { received: id, expected: 'valid ID, string, or array' },
                methodName
            );
        }

        let numericId = null;
        if (typeof id == 'string') {
            if (id.startsWith('id ')) numericId = id.slice(3);
            else numericId = Number(id);
        } else if (typeof id == 'number') {
            numericId = id;
        } else if (Array.isArray(id)) {
            if (id[0] == 'id') numericId = id[1];
            else numericId = id[0];
        } else {
            // Throw error for unsupported types (like objects)
            throw new M4LLibErrors.M4LLibError(
                'ID parameter must be a string, number, or array',
                'VALIDATION_ERROR',
                { received: typeof id, value: id, expected: 'string, number, or array' },
                methodName
            );
        }

        // Validate that we got a valid numeric ID
        if (numericId === null || isNaN(numericId)) {
            throw new M4LLibErrors.M4LLibError(
                'Could not convert ID to a valid number',
                'VALIDATION_ERROR',
                { received: id, converted: numericId, expected: 'valid number' },
                methodName
            );
        }

        return numericId;
    }

    /**
     * Iterates over an array of IDs
     * 
     * @static
     * @param {Array} id_array - The array of IDs to iterate over (can be in "id N" format or just numbers)
     * @param {Function} callback - The function to call for each ID
     * @returns {Array} An array containing the results of calling the callback function for each ID
     * 
     * @example
     * M4LLib.iterateIds([id, 1, id, 2, id, 3], (id) => {
     *     post('ID:', id, '\n');
     * });
     */
    static iterateIds(id_array, fn) {
        id_array = this.conformIdArray(id_array);
        const response = [];
        for (let i = 0; i < id_array.length; i++) {
            response.push(fn(id_array[i]));
        }
        return response;
    }

    /**
     * Executes a function with a LiveAPI object and ensures proper cleanup.
     * This implements the RAII pattern for LiveAPI objects and works with any Live object type.
     * 
     * @static
     * @param {string|number} pathOrId - The path or ID to create the LiveAPI object from. Numeric IDs are automatically converted to "id N" format for LiveAPI.
     * @param {Function} operation - The function to execute with the LiveAPI object
     * @param {Object} [context=null] - The context (this) to use when executing the operation
     * @param {Array} [args=[]] - Arguments to pass to the operation function
     * @param {string} [methodName='M4LLib.withLiveAPI'] - The name of the method for error handling
     * @returns {*} The return value of the operation function
     * @throws {M4LLibError} If the operation fails, LiveAPI creation fails, operation parameter is not a function, or the operation fails
     * 
     * @example
     * // Get a track property
     * const trackName = M4LLib.withLiveAPI(trackId, (track) => {
     *     return track.get('name');
     * });
     * 
     * // Set a device parameter
     * M4LLib.withLiveAPI(deviceId, (device) => {
     *     device.set('parameters 0', 0.5);
     * });
     * 
     * // Call a song method
     * M4LLib.withLiveAPI('live_set', (song) => {
     *     song.call('create_scene', -1);
     * });
     * 
     * // Work with application view
     * const viewInfo = M4LLib.withLiveAPI('live_app view', (view) => {
     *     return view.get('focused_view');
     * });
     * 
     * // Works with both numeric IDs and "id N" format
     * const trackName = M4LLib.withLiveAPI(123, (track) => {
     *     return track.get('name');
     * });
     * 
     * // With context and arguments
     * const result = M4LLib.withLiveAPI(trackId, function(track, value) {
     *     track.set('name', this.prefix + value);
     * }, { prefix: 'My_' }, [trackName]);
     */
    static withLiveAPI(pathOrId, operation, context = null, args = [], methodName = 'M4LLib.withLiveAPI') {
        let liveApi = null;
        // Ensure methodName is always a valid string
        if (!methodName || typeof methodName !== 'string') {
            methodName = 'M4LLib.withLiveAPI';
        }

        const originalPathOrId = pathOrId; // Keep original for error reporting

        try {
            pathOrId = this.conformPathOrId(pathOrId);
            if (!pathOrId) {
                throw new M4LLibErrors.M4LLibError(
                    'Path or ID must be a valid path or ID',
                    'VALIDATION_ERROR',
                    { received: originalPathOrId, expected: 'valid path or ID' },
                    methodName
                );
            }
            // Validate inputs
            if (typeof operation !== 'function') {
                throw new M4LLibErrors.M4LLibError(
                    'Operation parameter must be a function',
                    'VALIDATION_ERROR',
                    { received: typeof operation, expected: 'function' },
                    methodName
                );
            }

            // Create the LiveAPI object
            liveApi = new LiveAPI(pathOrId);

            // Execute the operation with the LiveAPI object
            return operation.apply(context, [liveApi, ...args]);

        } catch (error) {
            // If it's already an M4LLibError, rethrow it
            if (error instanceof M4LLibErrors.M4LLibError) {
                throw error;
            }

            // Wrap other errors in M4LLibError
            throw new M4LLibErrors.M4LLibError(
                'LiveAPI operation failed',
                'LIVE_API_ERROR',
                {
                    originalError: error.message,
                    originalPathOrId: originalPathOrId,
                    pathOrId: pathOrId,
                    operation: operation.name || 'anonymous'
                },
                methodName
            );
        } finally {
            // Always clean up the LiveAPI object
            if (liveApi) {
                liveApi.freepeer();
            }
        }
    }

    /**
     * Schedules a function to be executed with a delay using Max's Task system.
     * This is useful for avoiding Ableton Live's restrictions on triggering certain operations
     * in response to notifications.
     * 
     * @static
     * @param {Function} fn - The function to execute
     * @param {Object} [context=null] - The context (this) to use when executing the function
     * @param {Array} [args=[]] - Arguments to pass to the function
     * @param {number} [delay=0] - Delay in milliseconds before execution (default: 0)
     * @throws {M4LLibError} If the function parameter is not a function or the operation fails
     * 
     * @example
     * // Defer a function call with no delay
     * M4LLib.defer(() => {
     *     post("This runs in a lower priority thread\n");
     * });
     * 
     * // Defer with context and arguments
     * M4LLib.defer(myFunction, this, [arg1, arg2], 100);
     */
    static defer(fn, context = null, args = [], delay = 0) {
        const methodName = 'M4LLib.defer';

        try {
            if (typeof fn !== 'function') {
                throw new M4LLibErrors.M4LLibError(
                    'First argument must be a function',
                    'VALIDATION_ERROR',
                    { received: typeof fn, expected: 'function' },
                    methodName
                );
            }

            // Create a wrapper function that calls the original function
            // Note: Task objects automatically clean themselves up when the function completes
            // Calling freepeer() manually causes "removeproperty called on invalid object" error
            const wrapper = function () {
                try {
                    // Execute the original function
                    fn.apply(context, args);
                } catch (error) {
                    // Handle errors within the deferred function
                    M4LLibErrors.ErrorHandler.handle(error, methodName + '.deferred', false);
                }
                // Task automatically cleans up when function completes - no manual freepeer() needed
            };

            // Create a new Task with the wrapper function and schedule it
            const task = new Task(wrapper, null, []);
            task.schedule(delay);
        } catch (error) {
            M4LLibErrors.ErrorHandler.handle(error, methodName, false);
        }
    }

    /**
     * Validates and normalizes a path or ID
     * 
     * @static
     * @param {string|number} pathOrId - The path or ID to validate
     * @returns {string|null} The validated and normalized path or ID, or null if the operation fails
     */
    static conformPathOrId(pathOrId) {
        try {
            const methodName = 'M4LLib.conformPathOrId';

            // Handle null/undefined values explicitly
            if (pathOrId === null || pathOrId === undefined) {
                throw new M4LLibErrors.M4LLibError(
                    'Path or ID parameter cannot be null or undefined',
                    'VALIDATION_ERROR',
                    { received: pathOrId, expected: 'valid path, ID number, or string' },
                    methodName
                );
            }

            if (typeof pathOrId == 'number') {
                return this.prefixId(pathOrId);
            }
            if (typeof pathOrId != 'string') {
                throw new M4LLibErrors.M4LLibError(
                    'Path parameter must be a string',
                    'VALIDATION_ERROR',
                    { received: typeof pathOrId, expected: 'string' },
                    methodName
                );
            }

            // Check if string is actually a numeric ID
            const numericValue = Number(pathOrId);
            if (!isNaN(numericValue) && isFinite(numericValue) && pathOrId.trim() === numericValue.toString()) {
                return this.prefixId(numericValue);
            }

            const firstTerm = pathOrId.split(' ')[0];
            if (firstTerm == 'id') {
                throw new M4LLibErrors.M4LLibError(
                    'Invalid ID format. Use M4LLib.conformId() to convert it to a number.',
                    'VALIDATION_ERROR',
                    { received: pathOrId, expected: 'valid ID' },
                    methodName
                );
            }
            const VALID_FIRST_TERMS = ["control_surfaces", "live_app", "live_set", "this_device"];
            if (!VALID_FIRST_TERMS.includes(firstTerm)) {
                throw new M4LLibErrors.M4LLibError(
                    'Path parameter must be a valid path',
                    'VALIDATION_ERROR',
                    { received: pathOrId, expected: 'valid path' },
                    methodName
                );
            }
            return pathOrId;
        } catch (error) {
            M4LLibErrors.ErrorHandler.handle(error, methodName, false);
            return null;
        }
    }

    /**
     * Gets the index of an item from a path
     * 
     * @static
     * @param {string} path - The path to get the item index from
     * @param {string} itemType - The type of item to get the index of
     * @returns {number} The index of the item as a number
     * @throws {M4LLibError} If the item type is invalid or the operation fails
     * 
     * @example
     * const itemIndex = M4LLib.getItemIndexFromPath("live_set tracks 0", "tracks");
     * // Returns: "0"
     */
    static getItemIndexFromPath(path, itemType) {
        const methodName = 'M4LLib.getItemIndexFromPath';
        const VALID_ITEM_TYPES = ["tracks", "scenes", "clip_slots", "cue_points", "return_tracks", "arrangement_clips", "grooves", "control_surfaces", "return_chains", "chains", "devices", "drum_pads", "audio_inputs", "audio_outputs", "midi_inputs", "midi_outputs", "parameters"];
        if (!VALID_ITEM_TYPES.includes(itemType)) {
            throw new M4LLibErrors.M4LLibError(
                'Invalid item type. Must be one of: ' + VALID_ITEM_TYPES.join(', '),
                'VALIDATION_ERROR',
                { received: itemType, expected: 'valid item type' },
                methodName
            );
        }

        const pathParts = path.split(' ');
        const itemIndex = pathParts.indexOf(itemType);

        if (itemIndex == -1) {
            throw new M4LLibErrors.M4LLibError(
                'Item type not found in path',
                'VALIDATION_ERROR',
                { received: itemType + " for path: " + path, expected: 'valid item type' },
                methodName
            );
        }
        return Number(pathParts[itemIndex + 1]);
    }

    /**
     * Adds the "id " prefix to a numeric ID
     * 
     * @static
     * @param {number} numericId - The numeric ID to prefix
     * @returns {string} The ID with "id " prefix
     * @throws {M4LLibError} If the numericId parameter is not a number or the operation fails
     * 
     * @example
     * M4LLib.prefixId(123); // Returns: "id 123"
     */
    static prefixId(numericId) {
        return "id " + numericId;
    }

    /**
     * Validates that an ID is a number
     * 
     * @static
     * @param {string|number|Array} id - The ID to validate
     * @param {string} methodName - The name of the calling method for error context
     * @throws {M4LLibError} If the id parameter is invalid or the operation fails
     */
    static validateId(id, methodName) {
        const numericValue = Number(id);
        if (isNaN(numericValue) || !isFinite(numericValue)) {
            throw new M4LLibErrors.M4LLibError(
                'ID must be a valid number',
                'VALIDATION_ERROR',
                { received: id, suggestion: 'Use M4LLib.conformId() to convert formats' },
                methodName
            );
        }
    }

    // ========================================================================
    // OBJECT QUERIES
    // ========================================================================
    

    /**
     * Gets a property value from a LiveAPI object
     * 
     * @static
     * @param {Object} object - The LiveAPI object to get the property from
     * @param {string} property - The name of the property to get
     * @returns {*} The property value, or null if the property is not accessible
     */
    static getObjectProperty(object, property) {
        const methodName = 'M4LLib.getObjectProperty';
        
        if (M4LLib.LiveApiProperties.includes(property)) {
            return object[property];
        } else {
            // Check if this property has conditional access rules
            if (M4LLib.ConditionalProperties[property]) {
                const objectType = object.type;
                const conditionalRule = M4LLib.ConditionalProperties[property][objectType];
                
                if (conditionalRule) {
                    if (typeof conditionalRule.condition !== 'function') {
                        throw new M4LLibErrors.M4LLibError(
                            'Conditional rule is not a function',
                            'VALIDATION_ERROR',
                            { conditionalRule: conditionalRule.condition },
                            methodName
                        );
                    } else {
                        if (!conditionalRule.condition(object)) {
                            return null;
                        }
                    }
                }
            }
            let value = object.get(property);
            if(value.length == 1) value = value[0];
            return value;
        }
    }

    /**
     * Gets detailed information about a Live object
     * 
     * @static
     * @param {string|number} id - The ID of the object to get information for
     * @returns {Object} An object containing the parsed info string with properties and their types
     */
    static getObjectInfo(id) {
        const methodName = 'M4LLib.getObjectInfo';
        const object = new LiveAPI(this.prefixId(id));
        const info = object.info.split('\n');
        const infoObj = {};
        info.forEach((line) => {
            const spaceIndex = line.indexOf(' ');
            if (spaceIndex > 0) {
                const key = line.substring(0, spaceIndex);
                const value = line.substring(spaceIndex + 1);
                
                // Special handling for property entries (name type format)
                if (key === 'property') {
                    const lastSpaceIndex = value.lastIndexOf(' ');
                    const propertyName = lastSpaceIndex > 0 ? value.substring(0, lastSpaceIndex) : value;
                    const propertyType = lastSpaceIndex > 0 ? value.substring(lastSpaceIndex + 1) : 'unknown';
                    
                    if (!infoObj[key]) {
                        infoObj[key] = {};
                    }
                    infoObj[key][propertyName] = propertyType;
                } else {
                    // If key already exists, convert to array or add to existing array
                    if (infoObj[key]) {
                        if (Array.isArray(infoObj[key])) {
                            infoObj[key].push(value);
                        } else {
                            infoObj[key] = [infoObj[key], value];
                        }
                    } else {
                        infoObj[key] = value;
                    }
                }
            }
        });
        return infoObj;
    }

    /**
     * Gets the children of a specified class from a parent object
     * 
     * @static
     * @param {string|number} id - The ID of the parent object to get children from
     * @param {string} childClass - The class name of the children to retrieve (e.g., 'parameters', 'tracks')
     * @returns {Array<number>|null} An array of child IDs, or null if the operation fails
     */
    static getChildren(idOrPath, childClass) {
        const methodName = 'M4LLib.getChildren';
        try {
            const children = this.withLiveAPI(idOrPath, (parent) => parent.get(childClass));
            if(children.length === 1 && !(parseInt(children[0] > 0))) return null;
            return this.conformIdArray(children);
        } catch (error) {
            M4LLibErrors.ErrorHandler.handle(error, methodName, false);
            return null;
        }
    }

    static getProperty(idOrPath, property) {
        return this.withLiveAPI(idOrPath, (object) => {
            return this.getObjectProperty(object, property);
        });
    }

    /**
     * Gets properties for all children of a specified class from a parent object
     * 
     * @static
     * @param {string|number} id - The ID of the parent object to get children from
     * @param {string} childClass - The class name of the children to retrieve (e.g., 'parameters', 'tracks')
     * @param {Array<string>} [childProperties=null] - Array of property names to retrieve for each child. If null, uses all valid properties
     * @returns {Object|null} An object where keys are child IDs and values are objects containing the requested properties, or null if the operation fails
     * @throws {M4LLibError} If the parent ID is invalid, child class is not valid for the parent, or the operation fails
     * 
     * @example
     * // Get all parameter properties for a device
     * const deviceParams = M4LLib.getPropertiesForChildren(deviceId, 'parameters');
     * // Returns: { "id 1": { name: "Volume", value: 0.5 }, "id 2": { name: "Pan", value: 0 } }
     * 
     * @example
     * // Get specific properties for track children
     * const trackInfo = M4LLib.getPropertiesForChildren(liveSetId, 'tracks', ['name', 'color']);
     * // Returns: { "id 1": { name: "Audio Track", color: 0 }, "id 2": { name: "MIDI Track", color: 1 } }
     */
    static getPropertiesForChildren(id, childClass, childProperties = null, key = 'id') {
        const methodName = 'M4LLib.getPropertiesForChildren';
        try {
            const children = this.getChildren(id, childClass);
            if(!children || children.length === 0) {
                throw new M4LLibErrors.M4LLibError(
                    'No children found for the given ID and child class',
                    'VALIDATION_ERROR',
                    { received: id, childClass: childClass },
                    methodName
                );
            }
            return this.getPropertiesForObjects(children, childProperties, key);
        } catch (error) {
            M4LLibErrors.ErrorHandler.handle(error, methodName, false);
            return null;
        }
    }

    /**
     * Gets properties for an array of object IDs
     * 
     * @static
     * @param {Array<number>} idArray - Array of object IDs to get properties for
     * @param {Array<string>} [properties=null] - Array of property names to retrieve. If null, uses all valid properties
     * @param {string} [key='id'] - The key to use for the object IDs. 
     * @returns {Object|null} An object where keys are object IDs and values are objects containing the requested properties, or null if the operation fails
     * 
     * Note: If you specify a key, make sure it is unique for each object in the idArray. Otherwise, the properties will be overwritten.
     */
    static getPropertiesForObjects(idArray, properties = ['id', 'path'], key = null) {
        const methodName = 'M4LLib.getPropertiesForObjects';
        const dataType = key != null ? 'object' : 'array';
        try {
            if(!Array.isArray(idArray) || idArray.length === 0) {
                throw new M4LLibErrors.M4LLibError(
                    'IdArray parameter must be a non-empty array',
                    'VALIDATION_ERROR',
                    { received: idArray, expected: 'non-empty array' },
                    methodName
                );
            }
            idArray = this.conformIdArray(idArray);
            if(properties !== null && !Array.isArray(properties)) {
                throw new M4LLibErrors.M4LLibError(
                    'Properties argument must be an array',
                    'VALIDATION_ERROR',
                    { received: typeof properties, expected: 'array' },
                    methodName
                );
            }

            const validProperties = [...Object.keys(this.getObjectInfo(idArray[0]).property), 'id', 'path'] || [];

            if (properties !== null && !properties.every(prop => validProperties.includes(prop))) {
                const invalidProps = properties.filter(prop => !validProperties.includes(prop));
                throw new M4LLibErrors.M4LLibError(
                    'Invalid property names: ' + invalidProps.join(', '),
                    'VALIDATION_ERROR',
                    { received: invalidProps, expected: 'valid properties', validProperties: validProperties },
                    methodName
                );
            }

            if(![...properties, 'id', null].includes(key)) {
                throw new M4LLibErrors.M4LLibError(
                    'Key parameter must be one of: ' + [...properties, 'id'].join(', '),
                    'VALIDATION_ERROR',
                    { received: key, expected: 'valid key' },
                    methodName
                );
            }
            
            if (properties === null) {
                properties = validProperties;
            }
            
            const infoArray = this.iterateIds(idArray, (id) => {
                const object = new LiveAPI(this.prefixId(id));
                const data = properties.reduce((acc, property) => {
                    acc[property] = this.getObjectProperty(object, property);
                    return acc;
                }, {});
                object.freepeer();
                return { id: id, data: data };
            });
            const infoObj = {};
            if(dataType === 'object') {
            infoArray.forEach((info) => {
                const keyValue = key == 'id' ? info.id : info.data[key];
                if(infoObj[keyValue]) {
                    post('M4LLib Warning in ' + methodName + ': Key already exists: ' + keyValue + '. Overwriting previous value.\n');
                }
                    infoObj[keyValue] = info.data;
                });
                return infoObj;
            } else {
                return infoArray.map((info) => {
                    return info.data;
                });
            }
        } catch (error) {
            M4LLibErrors.ErrorHandler.handle(error, methodName, false);
            return null;
        }
        
    }

    static filterObjectsByPropertyValue(idArray, property, value) {
        const methodName = 'M4LLib.filterObjectsByPropertyValue';
        try {
            const objects = this.getPropertiesForObjects(idArray, ['id', property]);
            // post('objects: ', JSON.stringify(objects));
            const filtered = objects.filter(object => object[property] === value).map(object => Number(object.id))[0];
            // post('filtered objects: ', filtered);
            return filtered;
        } catch (error) {
            M4LLibErrors.ErrorHandler.handle(error, methodName, false);
            return null;
        }
    }

    // ========================================================================
    // DEVICES
    // ========================================================================
    

    /**
     * Gets the ID of the current device
     * 
     * @static
     * @returns {number|null} The device ID, or null if the operation fails
     * @throws {M4LLibError} If the operation fails
     */
    static getThisDeviceId() {
        const id = this.getIdFromPath('this_device');
        return id;
    }

    /**
     * Gets the track ID of the current device's track
     * 
     * @static
     * @returns {number|null} The track ID, or null if the operation fails
     * @throws {M4LLibError} If unable to access the current device or track or if the operation fails
     * 
     * @example
     * const trackId = M4LLib.getThisTrackId();
     * // Returns: "id 123"
     */
    static getThisTrackId() {
        let lapi = new LiveAPI('live_set this_device');
        const track_path = lapi.path.split(' ').slice(0, 3);
        lapi.freepeer();
        lapi = new LiveAPI(track_path);
        const track_id = lapi.id;
        lapi.freepeer();
        return track_id;
    }

    /**
     * Navigates to the device view
     * 
     * @static
     * @returns {boolean} True if the navigation was successful, false otherwise
     * @throws {M4LLibError} If device ID is invalid, navigation fails, or the operation fails
     */
    static navigateToDevice(deviceId) {
        const methodName = 'M4LLib.navigateToDevice';
        let view = null;
        let setView = null;

        try {
            this.validateId(deviceId, methodName);
            view = new LiveAPI('live_app view');
            view.call('focus_view', 'Detail/DeviceChain');

            setView = new LiveAPI('live_set view');
            setView.call('select_device', 'id', deviceId);

            return true;
        } catch (error) {
            M4LLibErrors.ErrorHandler.handle(error, methodName, false);
            return false;
        } finally {
            // Always clean up LiveAPI objects
            if (view) view.freepeer();
            if (setView) setView.freepeer();
        }
    }

    /**
     * Gets the names of the parameters for a device
     * 
     * @static
     * @param {string|number} deviceId - The ID of the device to get the parameters for
     * @returns {Object|null} An object where keys are parameter IDs and values are objects containing {name: string, id: number}, or null if the operation fails
     */
    static getDeviceParameterNames(deviceId) {
        const methodName = 'M4LLib.getDeviceParameterNames';
        try {
            this.validateId(deviceId, methodName);
            return this.getPropertiesForChildren(deviceId, 'parameters', ['id', 'name'], 'name');
        } catch (error) {
            M4LLibErrors.ErrorHandler.handle(error, methodName, false);
            return null;
        }
    }

    /**
     * Gets the parameter IDs for a device
     * 
     * @static
     * @param {string|number} deviceId - The ID of the device to get the parameters for
     * @returns {Array<number>|null} An array of parameter IDs, or null if the operation fails
     */
    static getDeviceParameters(deviceId) {
        const methodName = 'M4LLib.getDeviceParameters';
        try {
            return this.getChildren(deviceId, 'parameters');
        } catch (error) {
            M4LLibErrors.ErrorHandler.handle(error, methodName, false);
            return null;
        }
    }

    /**
     * Gets parameter information for a device
     * 
     * @static
     * @param {string|number} deviceId - The ID of the device to get the parameters for
     * @param {Array<string>} [properties=[]] - Array of property names to retrieve for each parameter
     * @returns {Object|null} An object where keys are parameter IDs and values are objects containing the requested properties, or null if the operation fails
     */
    static getDeviceParameterInfo(deviceId, properties = []) {
        const methodName = 'M4LLib.getDeviceParameterInfo';
        try {
            this.validateId(deviceId, methodName);
            if(deviceId == 0) {
                throw new M4LLibErrors.M4LLibError(
                    'Device ID cannot be 0',
                    'VALIDATION_ERROR',
                    { received: deviceId, expected: 'non-zero device ID' },
                    methodName
                );
            }
            return this.getPropertiesForChildren(deviceId, 'parameters', properties);
        } catch (error) {
            M4LLibErrors.ErrorHandler.handle(error, methodName, false);
            return null;
        }
    }

    // ========================================================================
    // MIDI CLIPS
    // ========================================================================
    
    /**
     * Dumps notes to the first empty clip slot for a specified track. If there is no next empty clip slot, it creates a new scene.
     * 
     * @static
     * @param {string|number} trackId - The track ID to create the clip in
     * @param {Object} notes - Object containing notes data with 'notes' key
     * @param {Array} notes.notes - Array of note objects to add to the clip
     * @returns {number|null} The ID of the created clip, or null if creation fails
     * @throws {M4LLibError} If track cannot have MIDI clips, notes format is invalid, any operation fails, or the operation fails
     *
     * 
     * @example
     * const notes = { notes: [{ pitch: 60, start_time: 0, duration: 1, velocity: 100 }] };
     * const clipId = M4LLib.dumpNotesToNextEmptyClipForTrack(trackId, notes);
     */
    static dumpNotesToNextEmptyClipForTrack(trackId, notes, length = null) {
        const methodName = 'M4LLib.dumpNotesToNextEmptyClipForTrack';

        try {
            this.validateId(trackId, methodName);

            if (Array.isArray(notes)) {
                notes = { notes: notes };
            }

            let nextEmptyClipSlotId = this.getNextEmptyClipSlotIdForTrack(trackId);
            if (!nextEmptyClipSlotId) {
                nextEmptyClipSlotId = this.createNewEmptyClipSlotForTrack(trackId);
            }

            return this.createMidiClipAndAddNotes(nextEmptyClipSlotId, notes, length);
        } catch (error) {
            M4LLibErrors.ErrorHandler.handle(error, methodName, false);
            return null;
        }
    }

    /**
     * Dumps notes to the end of the session clips for a specified track.
     * 
     * Similar to dumpNotesToNextEmptyClipForTrack, but instead of creatin the clip at the first empty clip slot,
     * it finds the last clip slot that is occupied with a clip, then creates a new clip in the next slot after that.
     * When necessary it also creates a new scene. 
     * 
     * @static
     * @param {string|number} trackId - The track ID to dump the notes to
     * @param {Object} notes - Object containing notes data
     * @param {Array} notes.notes - Array of note objects to add
     * @returns {number|null} The ID of the created clip, or null if creation fails
     * @throws {M4LLibError} If track cannot have MIDI clips, notes format is invalid, any operation fails, or the operation fails
     */
    static dumpNotesToEndOfSessionClipsForTrack(trackId, notes, length = null) {
        const methodName = 'M4LLib.dumpNotesToEndOfSessionClipsForTrack';
        try {
            this.validateId(trackId, methodName);
            const clipSlotIndex = parseInt(this.getIndexOfLastClipSlotWithClipForTrack(trackId)) + 1;
            const trackClipSlots = this.getClipSlotsForTrack(trackId);
            const trackClipSlotCount = this.getLengthFromIdArray(trackClipSlots);
            let clipSlotId = 0;
            if(clipSlotIndex >= trackClipSlotCount) {
                clipSlotId = this.createNewEmptyClipSlotForTrack(trackId);
            } else {
                clipSlotId = this.getItemFromIdArray(trackClipSlots, clipSlotIndex);
            }
            return this.createMidiClipAndAddNotes(clipSlotId, notes, length);
        } catch (error) {
            M4LLibErrors.ErrorHandler.handle(error, methodName, false);
            return null;
        }
    }

    /**
     * Creates a new MIDI clip and adds notes to it
     * 
     * @static
     * @param {string|number} clipSlotId - The clip slot ID to create the clip in
     * @param {Object} notes - Object containing notes data
     * @param {Array} notes.notes - Array of note objects to add
     * @returns {number|null} The ID of the created clip, or null if creation fails
     */
    static createMidiClipAndAddNotes(clipSlotId, notes, length = null) {
        const methodName = 'M4LLib.createMidiClipAndAddNotes';
        try {
            this.validateId(clipSlotId, methodName);
            const clipLength = length || this.calculateClipLengthFromNotes(notes);
            const clipId = this.createNewEmptyMidiClip(clipLength, clipSlotId);
            if (!clipId) {
                throw new M4LLibErrors.M4LLibError(
                    'Failed to create new MIDI clip',
                    'MIDI_OPERATION_ERROR',
                    { clipSlotId: clipSlotId },
                    methodName
                );
            }
            const success = this.addNotesToClip(clipId, notes);
            if (!success) {
                throw new M4LLibErrors.M4LLibError(
                    'Failed to add notes to clip',
                    'MIDI_OPERATION_ERROR',
                    { clipId: clipId, notes: notes },
                    methodName
                );
            }
            return clipId;
        } catch (error) {
            M4LLibErrors.ErrorHandler.handle(error, methodName, false);
            return null;
        }
    }

    /**
     * Calculates the minimal clip length to contain all notes, min 1 beat.
     * 
     * @static
     * @param {Array} notes - Array of note objects
     * @returns {number} The minimal clip length
     * @throws {M4LLibError} If the notes parameter is invalid or the operation fails
     */
    static calculateClipLengthFromNotes(notes) {
        this.validateNotes(notes, 'M4LLib.calculateClipLengthFromNotes');
        notes = notes.notes;
        if (!Array.isArray(notes) || notes.length === 0) return 1;
        const sorted = [...notes].sort((a, b) => (a.start_time || 0) - (b.start_time || 0));
        const last = sorted[sorted.length - 1] || { start_time: 0, duration: 0 };
        const end = (last.start_time || 0) + Math.max(0, last.duration || 0);
        return end > 1 ? end : 1;
    };

    /**
     * Adds notes to an existing MIDI clip
     * 
     * @static
     * @param {string|number} clipId - The ID of the clip to add notes to
     * @param {Object} notes - Object containing notes data
     * @param {Array} notes.notes - Array of note objects to add
     * @returns {boolean} True if the notes were added to the clip, false otherwise
     * @throws {M4LLibError} If notes object format is invalid, clip ID is invalid or the operation fails
     * 
     * @example
     * const notes = { notes: [{ pitch: 60, start_time: 0, duration: 1, velocity: 100 }] };
     * M4LLib.addNotesToClip(clipId, notes);
     */
    static addNotesToClip(clipId, notes) {
        const methodName = 'M4LLib.addNotesToClip';

        try {
            this.validateNotes(notes, methodName);

            // Validate inputs
            this.validateId(clipId, methodName);

            // Validate note structure
            if (notes.notes.length > 0) {
                const firstNote = notes.notes[0];
                const requiredFields = ['pitch', 'start_time', 'duration', 'velocity'];
                const missingFields = requiredFields.filter(field => !(field in firstNote));

                if (missingFields.length > 0) {
                    throw new M4LLibErrors.M4LLibError(
                        'Note objects must contain required fields: pitch, start_time, duration, velocity',
                        'VALIDATION_ERROR',
                        { missingFields, example: { pitch: 60, start_time: 0, duration: 1, velocity: 100 } },
                        methodName
                    );
                }
            }

            // Create and populate the Dict object
            let notesDict = null;
            let clip = null;
            try {
                notesDict = new Dict();
                notesDict.parse(JSON.stringify(notes));

                // Add notes to the clip
                clipId = this.prefixId(clipId);
                clip = new LiveAPI(clipId);
                clip.call('add_new_notes', notesDict);

                return true;
            } catch (liveApiError) {
                throw new M4LLibErrors.M4LLibError(
                    'Failed to add notes to clip via Live API',
                    'LIVE_API_ERROR',
                    {
                        originalError: liveApiError.message,
                        clipId: clip.id || 'unknown',
                        notesCount: notes.notes.length
                    },
                    methodName
                );
            } finally {
                // Always clean up the Dict object
                if (notesDict) {
                    notesDict.freepeer();
                }
                // Always clean up the clip object
                if (clip) {
                    clip.freepeer();
                }
            }

        } catch (error) {
            // Handle the error consistently
            M4LLibErrors.ErrorHandler.handle(error, methodName, false);
            return false;
        }
    }

    static validateNotes(notes, methodName) {
        if (!notes || typeof notes !== 'object') {
            throw new M4LLibErrors.M4LLibError(
                'Notes parameter must be an object',
                'VALIDATION_ERROR',
                { received: typeof notes, expected: 'object' },
                methodName
            );
        }

        const keys = Object.keys(notes);
        if (keys.length !== 1 || keys[0] !== 'notes') {
            throw new M4LLibErrors.M4LLibError(
                'Notes object must have exactly one key named "notes"',
                'VALIDATION_ERROR',
                { received: keys, expected: ['notes'] },
                methodName
            );
        }

        if (!Array.isArray(notes.notes)) {
            throw new M4LLibErrors.M4LLibError(
                'Notes.notes must be an array',
                'VALIDATION_ERROR',
                { received: typeof notes.notes, expected: 'array' },
                methodName
            );
        }
    }

    /**
     * Creates a new empty MIDI clip in a specified clip slot
     * 
     * @static
     * @param {number} length - The length of the clip in beats
     * @param {string|number} clipSlotId - The clip slot ID to create the clip in
     * @returns {number|null} The ID of the created clip, or null if creation fails
     * @throws {M4LLibError} If unable to get track path from clip slot path, clip creation fails, or the operation fails
     * 
     * @example
     * const clipId = M4LLib.createNewEmptyMidiClip(4, clipSlotId);
     * // Creates a 4-beat MIDI clip
     */
    static createNewEmptyMidiClip(length, clipSlotId) {
        const methodName = 'M4LLib.createNewEmptyMidiClip';
        let clipSlot = null;
        let clip = null;

        try {
            clipSlot = new LiveAPI(this.prefixId(clipSlotId));
            this.validateObjectType(clipSlot, 'ClipSlot', methodName);
            clipSlot.call('create_clip', length);
            clip = new LiveAPI(clipSlot.get('clip'));
            clip.set('loop_end', length);
            const id = clip.id;
            return id;
        } catch (error) {
            M4LLibErrors.ErrorHandler.handle(error, methodName, false);
            return null;
        } finally {
            // Always clean up LiveAPI objects
            if (clipSlot) clipSlot.freepeer();
            if (clip) clip.freepeer();
        }
    };

    /**
     * Creates a new empty clip slot for a specified track
     * 
     * @static
     * @param {string|number} trackId - The track ID to create the clip slot in
     * @returns {number|null} The ID of the created clip slot, or null if creation fails
     * @throws {M4LLibError} If track cannot have MIDI clips, clip slot creation fails, or the operation fails
     * 
     * @example
     * const clipSlotId = M4LLib.createNewEmptyClipSlotForTrack(trackId);
     */
    static createNewEmptyClipSlotForTrack(trackId) {
        const methodName = 'M4LLib.createNewEmptyClipSlotForTrack';
        try {
            this.validateId(trackId, methodName);
            const trackPath = this.getPathFromId(trackId);
            const newSceneIx = this.createNewSceneAtBottom();
            const clipSlotPath = trackPath + ' clip_slots ' + newSceneIx;
            const clipSlotId = this.getIdFromPath(clipSlotPath);
            return clipSlotId;
        } catch (error) {
            M4LLibErrors.ErrorHandler.handle(error, methodName, false);
            return null;
        }
    }

    /**
     * Finds the next empty clip slot for a specified track
     * 
     * @static
     * @param {string|number} trackId - The track ID to search for empty clip slots
     * @param {number} [start_index=0] - The starting index to search from
     * @returns {number|null} The ID of the next empty clip slot, or null if none found
     * @throws {M4LLibError} If track ID is invalid or the track cannot have MIDI clips
     * 
     * @example
     * const emptySlotId = M4LLib.getNextEmptyClipSlotIdForTrack(trackId, 2);
     * // Starts searching from index 2
     */
    static getNextEmptyClipSlotIdForTrack(trackId, start_index = 0) {
        const methodName = 'M4LLib.getNextEmptyClipSlotIdForTrack';
        try {
            const clipSlots = this.getClipSlotsForTrack(trackId);
            for (let i = start_index * 2 + 1; i < clipSlots.length; i += 2) {
                const id = this.prefixId(clipSlots[i]);
                const clipSlot = new LiveAPI(id);
                const hasClip = clipSlot.get('has_clip');
                if (hasClip == 0) {
                    const emptySlotId = clipSlot.id;
                    clipSlot.freepeer();
                    return emptySlotId;
                }
                clipSlot.freepeer();
            }
        } catch (error) {
            M4LLibErrors.ErrorHandler.handle(error, methodName, false);
            return 0;
        } finally {
            return 0;
        }
    };

    static getIndexOfLastClipSlotWithClipForTrack(trackId) {
        const methodName = 'M4LLib.getIndexOfLastClipSlotWithClipForTrack';
        try {
            const clipSlots = this.getClipSlotsForTrack(trackId);
            let lastClipSlotIndex = -1;
            for(let i = clipSlots.length - 1; i > 0; i -= 2) {
                const clipSlot = new LiveAPI(this.prefixId(clipSlots[i]));
                const hasClip = clipSlot.get('has_clip');
                if(hasClip == 1) {
                    lastClipSlotIndex = this.getItemIndexFromPath(clipSlot.path, 'clip_slots');
                    clipSlot.freepeer();
                    break;
                }
                clipSlot.freepeer();
            }
            return lastClipSlotIndex;
        } catch (error) {
            M4LLibErrors.ErrorHandler.handle(error, methodName, false);
            return -1;
        }
    }

    static getClipSlotsForTrack(trackId) {
        const methodName = 'M4LLib.getClipSlotsForTrack';
        try {
            this.validateId(trackId, methodName);
            const track = new LiveAPI(this.prefixId(trackId));
            this.validateObjectType(track, 'Track', methodName);
            const clipSlots = track.get('clip_slots');
            track.freepeer();
            return clipSlots;
        } catch (error) {
            M4LLibErrors.ErrorHandler.handle(error, methodName, false);
            return null;
        }
    }

    /**
     * Creates a new scene at the bottom of the scene list
     * 
     * @static
     * @returns {number|null} The index of the new scene, or null if creation fails
     * @throws {M4LLibError} If scene creation fails or the operation fails
     */
    static createNewSceneAtBottom() {
        const methodName = 'M4LLib.createNewSceneAtBottom';
        let liveset = null;
        try {
            liveset = new LiveAPI('live_set');
            liveset.call('create_scene', -1);
            const newSceneIndex = liveset.get('scenes').length / 2 - 1;
            return newSceneIndex;
        } catch (error) {
            M4LLibErrors.ErrorHandler.handle(error, methodName, false);
            return null;
        } finally {
            if (liveset) liveset.freepeer();
        }
    }

    // ========================================================================
    // TRACKS
    // ========================================================================
    

    /**
     * Extracts the track path from a full path string
     * 
     * @static
     * @param {string} path - The full path string (e.g., "live_set tracks 0 clip_slots 0")
     * @returns {string|null} The track path (e.g., "live_set tracks 0"), or null if invalid
     * @throws {M4LLibError} If path is not a string, doesn't contain expected structure, or the operation fails
     * 
     * @example
     * const trackPath = M4LLib.getTrackPathFromPath("live_set tracks 0 clip_slots 0");
     * // Returns: "live_set tracks 0"
     */
    static getTrackPathFromPath(path) {
        const methodName = 'M4LLib.getTrackPathFromPath';

        try {
            if (typeof path != 'string') {
                throw new M4LLibErrors.M4LLibError(
                    'Path parameter must be a string',
                    'VALIDATION_ERROR',
                    { received: typeof path, expected: 'string' },
                    methodName
                );
            }
            const pathParts = path.split(' ');
            if (pathParts[1] !== 'tracks') {
                throw new M4LLibErrors.M4LLibError(
                    'Invalid path structure. Expected "tracks" at position 1',
                    'VALIDATION_ERROR',
                    { received: pathParts[1], expected: 'tracks', fullPath: path },
                    methodName
                );
            }
            const trackPathParts = pathParts.slice(0, 3);
            return trackPathParts.join(' ');
        } catch (error) {
            M4LLibErrors.ErrorHandler.handle(error, methodName, false);
            return null;
        }
    }

    // ========================================================================
    // OBJECT PATH AND ID UTILITIES
    // ========================================================================

    /**
     * Gets the ID from a path
     * 
     * @static
     * @param {string} path - The path to get the ID from
     * @returns {number|null} The ID, or null if the operation fails
     * @throws {M4LLibError} If path is not a string or the operation fails
     */
    static getIdFromPath(path) {
        const methodName = 'M4LLib.getIdFromPath';
        let object = null;

        try {
            if (typeof path != 'string') {
                throw new M4LLibErrors.M4LLibError(
                    'Path parameter must be a string',
                    'VALIDATION_ERROR',
                    { received: typeof path, expected: 'string' },
                    methodName
                );
            }
            object = new LiveAPI(path);
            const id = Number(object.id);
            return id;
        } catch (error) {
            M4LLibErrors.ErrorHandler.handle(error, methodName, false);
            return null;
        } finally {
            // Always clean up LiveAPI objects
            if (object) object.freepeer();
        }
    }

    /**
     * Gets the path from an object ID
     * 
     * @static
     * @param {string|number} id - The ID of the object to get the path for
     * @returns {string|null} The path of the object, or null if the operation fails
     */
    static getPathFromId(id) {
        const methodName = 'M4LLib.getPathFromId';
        return this.withLiveAPI(id, (object) => {
            return object.path;
        }, null, [], methodName);
    }

    /**
     * Gets the ID from a LiveAPI object
     * 
     * @static
     * @param {Object} object - The LiveAPI object to get the ID from
     * @returns {number} The ID of the object
     * @throws {M4LLibError} If the object parameter is invalid or the operation fails
     * 
     * @example
     * const track = new LiveAPI(trackId);
     * const id = M4LLib.getIdFromObject(track);
     * track.freepeer();
     */
    static getIdFromObject(object) {
        const id = object.id;
        return id;
    }

    /**
     * Converts an array of mixed ID formats to an array of numeric IDs
     * 
     * @static
     * @param {Array} id_array - The array of IDs to convert (can be in "id N" format or just numbers)
     * @returns {Array<number>} An array containing only the numeric IDs
     */
    static conformIdArray(id_array) {
        const methodName = 'M4LLib.conformIdArray';
        try {
            if(!Array.isArray(id_array)) {
                throw new M4LLibErrors.M4LLibError(
                    'ID array parameter must be an array',
                    'VALIDATION_ERROR',
                    { received: typeof id_array, expected: 'array' },
                    methodName
                );
            }
            const idsOnly = id_array.filter(id => typeof id == 'number');
            if(idsOnly.length < 1) {
                throw new M4LLibErrors.M4LLibError(
                    'ID array contains no numbers',
                    'VALIDATION_ERROR',
                    { received: id_array, expected: 'array of numbers' },
                    methodName
                );
            }
            return idsOnly;
        } catch (error) {
            M4LLibErrors.ErrorHandler.handle(error, methodName, false);
            return [];
        }
    }

    /**
     * Gets the number of objects in an array of Live Object IDs (such as returned by .children)
     * 
     * @static
     * @param {Array} id_array - The array of IDs to get the length of
     * @returns {number} The length of the array
     */
    static getLengthFromIdArray(id_array) {
        const methodName = 'M4LLib.getLengthFromIdArray';
        try {
            const idsOnly = this.conformIdArray(id_array);
            return idsOnly.length;
        } catch (error) {
            M4LLibErrors.ErrorHandler.handle(error, methodName, false);
            return 0;
        }
    }

    /**
     * Gets an item from an array of Live Object IDs (such as returned by .children)
     * 
     * @static
     * @param {Array} id_array - The array of IDs to get the item from
     * @param {number} index - The index of the item to get
     * @returns {number|null} The item, or null if the operation fails
     */
    static getItemFromIdArray(id_array, index) {
        const methodName = 'M4LLib.getItemFromIdArray';
        try {
            const idsOnly = this.conformIdArray(id_array);
            return idsOnly[index];
        } catch (error) {
            M4LLibErrors.ErrorHandler.handle(error, methodName, false);
            return null;
        }
    }

    /**
     * Validates that an object is a LiveAPI object and of a specific type
     * 
     * @static
     * @param {Object} object - The object to validate
     * @param {string} objectType - The expected type of the object (e.g. 'Track', 'ClipSlot', 'Scene', 'DeviceParameter')
     * @param {string} methodName - The name of the calling method for error context
     * @returns {boolean} True if the object is a LiveAPI object and of the specified type, false otherwise
     * @throws {M4LLibError} If the object parameter is invalid or the operation fails
     */
    static validateObjectType(object, objectType, methodName) {
        const thisMethodName = 'M4LLib.validateObjectType';
        try {
            if(!(object instanceof LiveAPI)) {
                throw new M4LLibErrors.M4LLibError(
                    'Object parameter must be a LiveAPI object',
                    'VALIDATION_ERROR',
                    { received: typeof object, expected: 'LiveAPI' },
                    thisMethodName
                );
            }
            if(object.type != objectType) {
                throw new M4LLibErrors.M4LLibError(
                    'Object at ID ' + object.id + ' is not a ' + objectType,
                    'VALIDATION_ERROR',
                    { objectId: object.id, objectType: object.type },
                    methodName
                );
            }
            return true;   
        } catch (error) {
            return false;
        }
    }

    // ========================================================================
    // GENERAL MAX UTILITIES
    // ========================================================================

    /**
     * Javascript object to Max dictionary
     * 
     * @static
     * @param {Object} obj - The Javascript object to convert to a Max dictionary
     * @param {Dict} dict - The Max dictionary to convert the object to (optional)
     * @returns {Dict} The Max dictionary containing the converted object
     * 
     *  Note: Dictionaries are not automatically freed by the JS garbage collector, 
     *  so it is your responsibility to free them using Dict.freepeer() when you are done using them.
     */
    static objToDict(obj, dict = null) {
        const methodName = 'M4LLib.objToDict';
        if (dict == null) {
            dict = new Dict();
        } else if (!(dict instanceof Dict)) {
            throw new M4LLibErrors.M4LLibError(
                'Dict parameter must be a Max dictionary',
                'VALIDATION_ERROR',
                { received: typeof dict, expected: 'Dict' },
                methodName
            );
        }
        dict.parse(JSON.stringify(obj));
        return dict;
    }

    /**
     * Max dictionary to Javascript object
     * 
     * @static
     * @param {Dict} dict - The Max dictionary to convert to a Javascript object
     * @returns {Object} The Javascript object containing the converted dictionary
     * 
     *  Note: Dictionaries are not automatically freed by the JS garbage collector, 
     *  so it is your responsibility to free them using Dict.freepeer() when you are done using them.
     */
    static dictToObj(dict) {
        const methodName = 'M4LLib.dictToObj';
        if (!(dict instanceof Dict)) {
            throw new M4LLibErrors.M4LLibError(
                'Dict parameter must be a Max dictionary',
                'VALIDATION_ERROR',
                { received: typeof dict, expected: 'Dict' },
                methodName
            );
        }
        return JSON.parse(dict.stringify());
    }
}

// ========================================================================
// OBSERVER PATTERN UTILITIES
// ========================================================================

/**
 * BaseObserver - Base class for Live object observers
 * 
 * Provides common functionality for observing Live objects, including
 * active state management, callback handling, and resource cleanup.
 * 
 * @abstract
 * @since 1.0.0
 */
class BaseObserver {
    #active = false;

    /**
     * Creates a new BaseObserver instance
     * 
     * @param {Function} callback - The function to call when the observed object changes
     * @param {Object} [context=null] - The context (this) to use when calling the callback
     * @param {Object} [callbackData=null] - Data object passed to callback
     */
    constructor(callback, context = null, callbackData = null) {
        const methodName = 'BaseObserver.constructor';

        try {
            if (typeof callback !== 'function') {
                throw new M4LLibErrors.M4LLibError(
                    'Callback parameter must be a function',
                    'VALIDATION_ERROR',
                    { received: typeof callback, expected: 'function' },
                    methodName
                );
            }

            this.callback = callback;
            this.context = context;
            this.callbackData = callbackData;
            this.object = null;

        } catch (error) {
            if (error instanceof M4LLibErrors.M4LLibError) {
                throw error;
            }

            throw new M4LLibErrors.M4LLibError(
                'Failed to create BaseObserver',
                'OBSERVER_CREATION_ERROR',
                {
                    originalError: error.message,
                    callback: callback.name || 'anonymous'
                },
                methodName
            );
        }
    }

    /**
     * Checks if the observer is currently active
     * 
     * @returns {boolean} True if the observer is active, false otherwise
     */
    get active() {
        return this.#active;
    }

    /**
     * Sets the active state
     * 
     * @param {boolean} value - The active state
     * @protected
     */
    set active(value) {
        this.#active = value;
    }

    /**
     * Destroys the observer and cleans up resources
     * 
     * This method should be called when the observer is no longer needed to prevent
     * memory leaks and ensure proper cleanup of LiveAPI resources.
     */
    destroy() {
        if (this.object) {
            this.object.freepeer();
            this.object = null;
        }
        this.active = false;
        this.callback = null;
        this.context = null;
        this.callbackData = null;
    }

    /**
     * Ensures the observer is active and object is available
     * 
     * @protected
     * @throws {M4LLibError} If observer is inactive or object is null
     */
    _ensureActive() {
        if (!this.active || !this.object) {
            throw new M4LLibErrors.M4LLibError(
                'Observer is inactive or object is null. Call init() to create the observer.',
                'OBSERVER_ERROR',
                {},
                'BaseObserver._ensureActive'
            );
        }
        return true;
    }
}

/**
 * IdObserver - A utility class for monitoring Live objects and managing LiveAPI resources
 * 
 * This class implements the Observer pattern for Live objects, automatically managing
 * LiveAPI lifecycle and providing a clean interface for monitoring changes.
 * 
 * @since 1.0.0
 */
class IdObserver extends BaseObserver {
    /**
     * Tracks the ID of the object at a given path. 
     * This class uses 'mode 1' of LiveAPI, which means that it follows the path rather than the object.
     * For this reason, it is meant to be used particularly with non-canonical paths like `live_set view detail_clip`.
     * 
     * 
     * @param {string|number} pathOrId - The Live path or object ID to monitor (e.g., 'live_set view detail_clip' or 123)
     * @param {Function} callback - The function to call when the observed object changes
     * @param {Object} [context=null] - The context (this) to use when calling the callback
     * @param {Object} [callbackData=null] - Data object passed to callback
     * @throws {M4LLibError} If pathOrId is invalid or callback is not a function
     * 
     * @example
     * // Monitor detail clip changes
     * const detailClipObserver = new IdObserver(
     *     'live_set view detail_clip',
     *     (detailClip) => {
     *         post('Detail clip changed:', detailClip.id, '\n');
     *     }
     * );
     * 
     * // Monitor with context and callback data
     * const trackObserver = new IdObserver(
     *     'live_set tracks 0',
     *     function(track, callbackData) {
     *         post('Track changed:', track.get('name'), 'Custom data:', callbackData, '\n');
     *     },
     *     this,
     *     { customValue: 'myCustomValue' }
     * );
     */
    constructor(pathOrId, callback, context = null, callbackData = null) {
        const methodName = 'IdObserver.constructor';

        try {
            // Call parent constructor
            super(callback, context, callbackData);

            // Validate pathOrId
            if (pathOrId === null || pathOrId === undefined) {
                throw new M4LLibErrors.M4LLibError(
                    'PathOrId parameter cannot be null or undefined',
                    'VALIDATION_ERROR',
                    { received: pathOrId, expected: 'string or number' },
                    methodName
                );
            }

            this.pathOrId = pathOrId;

        } catch (error) {
            // Wrap and rethrow the error
            if (error instanceof M4LLibErrors.M4LLibError) {
                throw error;
            }

            throw new M4LLibErrors.M4LLibError(
                'Failed to create IdObserver',
                'OBSERVER_CREATION_ERROR',
                {
                    originalError: error.message,
                    pathOrId: pathOrId,
                    callback: callback.name || 'anonymous'
                },
                methodName
            );
        }
    }

    init() {
        if(this.object instanceof LiveAPI) {
            this.object.freepeer();
            this.object = null;
        }
        const conformedPath = M4LLib.conformPathOrId(this.pathOrId);
        this.object = new LiveAPI(conformedPath);
        this.object.mode = 1;
        this.active = true;
    }

    /**
     * Creates a wrapper function that calls the user's callback with proper error handling
     * 
     * @private
     * @returns {Function} The wrapped callback function
     */
    _createCallbackWrapper() {
        return () => {
            try {
                if (this.active && this.object) {
                    // Call the user's callback with the LiveAPI object and callback data
                    this.callback.call(this.context, this.object, this.callbackData);
                }
            } catch (error) {
                // Log errors but don't crash the observer
                M4LLibErrors.ErrorHandler.handle(error, 'IdObserver.callback', false);
            }
        };
    }

    /**
     * Gets the current ID of the observed object
     * 
     * @returns {number} The current ID
     * 
     * @example
     * const currentId = detailClipObserver.id;
     * if (currentId !== 0) {
     *     post('Current detail clip ID:', currentId, '\n');
     * }
     */
    get id() {
        this._ensureActive();
        return this.object.id;
    }

    /**
     * Gets the current path of the observed object
     * 
     * @returns {string} The current path
     * 
     * @example
     * const currentPath = detailClipObserver.path;
     * post('Current detail clip path:', currentPath, '\n');
     */
    get path() {
        this._ensureActive();
        return this.object.path;
    }


    /**
     * Temporarily pauses the observer
     * 
     * The observer will stop calling the callback but maintains its LiveAPI connection.
     * Use resume() to reactivate it.
     * 
     * @example
     * detailClipObserver.pause();
     * // ... do some work that shouldn't trigger callbacks ...
     * detailClipObserver.resume();
     */
    pause() {
        if (!this.object) {
            return;
        }
        this.active = false;
        this.object.mode = 0;
    }

    /**
     * Resumes a paused observer
     * 
     * The observer will resume calling the callback when the observed object changes.
     * 
     * @example
     * detailClipObserver.resume();
     */
    resume() {
        if (!this.object) {
            return;
        }
        this.active = true;
        this.object.mode = 1;
    }

    /**
     * Destroys the observer and cleans up resources
     * 
     * This method should be called when the observer is no longer needed to prevent
     * memory leaks and ensure proper cleanup of LiveAPI resources.
     * 
     * @example
     * // Clean up when done
     * detailClipObserver.destroy();
     */
    destroy() {
        super.destroy();
        this.pathOrId = null;
    }

    _ensureActive() {
        if (!this.active || !this.object) {
            throw new M4LLibErrors.M4LLibError(
                'Observer is inactive or object is null. Call init() to create the observer.',
                'OBSERVER_ERROR',
                { pathOrId: this.pathOrId },
                'IdObserver._ensureActive'
            );
        }
        return true;
    }
}

/**
 * ParameterReference - A utility class for managing device parameter references
 * 
 * This class provides access to device parameters by name, using a ParameterReference
 * to maintain a mapping between parameter names and their IDs.
 * 
 * @since 1.0.0
 */
class ParameterReference {
    #parameters = {};
    #api = null;
    #devicePath = 'live_set this_device';

    /**
     * Creates a new ParameterReference instance
     * 
     * @param {boolean} [init=false] - If true, immediately calls init()
     * @param {string} [devicePath='live_set this_device'] - Path to the device to reference
     */
    constructor(init = false, devicePath = 'live_set this_device') {
        this.#devicePath = devicePath;
        if(init) this.init();
    }

    /**
     * Gets the current device path
     * 
     * @returns {string} The device path
     */
    get devicePath() {
        return this.#devicePath;
    }

    /**
     * Sets the device path
     * 
     * @param {string} path - The new device path
     * @throws {M4LLibError} If path is invalid
     */
    set devicePath(path) {
        const methodName = 'ParameterReference.devicePath.setter';
        
        if (typeof path !== 'string' || path.length === 0) {
            throw new M4LLibErrors.M4LLibError(
                'Device path must be a non-empty string',
                'VALIDATION_ERROR',
                { received: typeof path },
                methodName
            );
        }
        
        this.#devicePath = path;
    }

    /**
     * Gets the parameters object
     * 
     * @returns {Object} Object mapping parameter names to {id, name} objects
     */
    get parameters() {
        return this.#parameters;
    }

    /**
     * Initializes the ParameterReference by creating a LiveAPI connection to the device
     * and validating that the path points to a Device object.
     * 
     * @throws {M4LLibError} If the path does not point to a Device
     */
    init() {
        const methodName = 'ParameterReference.init';

        try {
            // Clean up existing API if present
            if(this.#api instanceof LiveAPI) {
                this.#api.freepeer();
                this.#api = null;
            }

            // Create LiveAPI for the device path
            this.#api = new LiveAPI(this.#devicePath);

            // Validate that the object is a Device
            this._validateDevice();

            // Update parameters
            this.update();

        } catch (error) {
            if (this.#api instanceof LiveAPI) {
                this.#api.freepeer();
                this.#api = null;
            }
            
            if (error instanceof M4LLibErrors.M4LLibError) {
                throw error;
            }

            throw new M4LLibErrors.M4LLibError(
                'Failed to initialize ParameterReference',
                'INITIALIZATION_ERROR',
                {
                    originalError: error.message,
                    devicePath: this.#devicePath
                },
                methodName
            );
        }
    }

    /**
     * Validates that the LiveAPI object points to a Device
     * 
     * @private
     * @throws {M4LLibError} If the object is not a Device
     */
    _validateDevice() {
        const methodName = 'ParameterReference._validateDevice';

        if (!this.#api || !this.#api.id) {
            throw new M4LLibErrors.M4LLibError(
                'LiveAPI object is not valid',
                'VALIDATION_ERROR',
                { devicePath: this.#devicePath },
                methodName
            );
        }

        // Get the type property to verify it's a Device
        // According to LiveAPI docs: type is a read-only string property
        const type = this.#api.type;
        
        if (!type || typeof type !== 'string' || type.length === 0) {
            throw new M4LLibErrors.M4LLibError(
                'Could not determine object type at path: ' + this.#devicePath,
                'VALIDATION_ERROR',
                { devicePath: this.#devicePath },
                methodName
            );
        }

        // Device types end with "Device" (e.g., "MaxDevice", "MeldDevice", "MixerDevice", etc.)
        // or could be just "Device" for the base class
        if (!type.endsWith('Device')) {
            throw new M4LLibErrors.M4LLibError(
                'Object at path is not a Device. Expected a Device or Device subclass, got: ' + type,
                'VALIDATION_ERROR',
                {
                    devicePath: this.#devicePath,
                    type: type,
                    expected: 'Device or Device subclass (e.g., MaxDevice, MeldDevice, MixerDevice)'
                },
                methodName
            );
        }
    }

    /**
     * Updates the parameters mapping by querying the device
     */
    update() {
        if (!this.#api || !this.#api.id) {
            post('Warning: Cannot update parameters - LiveAPI not initialized\n');
            return;
        }
        this.#parameters = M4LLib.getDeviceParameterNames(this.#api.id);
    }

    /**
     * Gets parameter information by name
     * 
     * @param {string} paramName - The name of the parameter
     * @returns {Object|null} Object with {id, name} or null if not found
     */
    get(paramName) {
        return this.#parameters[paramName] || null;
    }
}

/**
 * PropertyObserver - A utility class for monitoring property changes on Live objects
 * 
 * This class implements the Observer pattern for Live object properties, automatically managing
 * LiveAPI lifecycle and providing a clean interface for monitoring property changes.
 * 
 * @since 1.0.0
 */
class PropertyObserver extends BaseObserver {
    /**
     * Tracks property changes on a Live object.
     * This class uses 'mode 0' of LiveAPI by default, which means it observes the property
     * of a specific object. The object can be specified by path or ID.
     * 
     * @param {string|number} pathOrId - The Live path or object ID to observe (e.g., 'live_set tracks 0' or 123)
     * @param {string} propertyName - The name of the property to observe (e.g., 'value' for DeviceParameter)
     * @param {Function} callback - The function to call when the property changes
     * @param {Object} [callbackData=null] - Data object passed to callback
     * @param {Object} [context=null] - The context (this) to use when calling the callback
     * @throws {M4LLibError} If pathOrId is invalid, propertyName is invalid, or callback is not a function
     * 
     * @example
     * // Monitor a device parameter value
     * const paramObserver = new PropertyObserver(
     *     deviceParamId,
     *     'value',
     *     (liveApi, property, value, data) => {
     *         post('Parameter value changed:', value, '\n');
     *     }
     * );
     * 
     * // Monitor with context and callback data
     * const trackObserver = new PropertyObserver(
     *     'live_set tracks 0',
     *     'name',
     *     function(liveApi, property, value, callbackData) {
     *         post('Track name changed:', value, 'Custom data:', callbackData, '\n');
     *     },
     *     { customValue: 'myCustomValue' },
     *     this
     * );
     */
    constructor(pathOrId, propertyName, callback, callbackData = null, context = null) {
        const methodName = 'PropertyObserver.constructor';

        try {
            // Call parent constructor
            super(callback, context, callbackData);

            // Validate pathOrId
            if (pathOrId === null || pathOrId === undefined) {
                throw new M4LLibErrors.M4LLibError(
                    'PathOrId parameter cannot be null or undefined',
                    'VALIDATION_ERROR',
                    { received: pathOrId, expected: 'string or number' },
                    methodName
                );
            }

            // Validate propertyName
            if (typeof propertyName !== 'string' || propertyName.length === 0) {
                throw new M4LLibErrors.M4LLibError(
                    'PropertyName parameter must be a non-empty string',
                    'VALIDATION_ERROR',
                    { received: typeof propertyName, value: propertyName, expected: 'non-empty string' },
                    methodName
                );
            }

            this.pathOrId = pathOrId;
            this.propertyName = propertyName;
            this.observeId = false;

        } catch (error) {
            // Wrap and rethrow the error
            if (error instanceof M4LLibErrors.M4LLibError) {
                throw error;
            }

            throw new M4LLibErrors.M4LLibError(
                'Failed to create PropertyObserver',
                'OBSERVER_CREATION_ERROR',
                {
                    originalError: error.message,
                    pathOrId: pathOrId,
                    propertyName: propertyName,
                    callback: callback.name || 'anonymous'
                },
                methodName
            );
        }
    }

    init() {
        if(this.object instanceof LiveAPI) {
            this.object.freepeer();
            this.object = null;
        }
        const conformedPath = M4LLib.conformPathOrId(this.pathOrId);
        const callbackWrapper = this._createCallbackWrapper();
        this.object = new LiveAPI(callbackWrapper, conformedPath);
        this.object.mode = this.observeId ? 1 : 0;
        this.object.property = this.propertyName;
        this.active = true;
    }

    /**
     * Creates a wrapper function that calls the user's callback with proper error handling
     * 
     * @private
     * @returns {Function} The wrapped callback function
     */
    _createCallbackWrapper() {
        return () => {
            try {
                if (this.active && this.object) {
                    // Get the current property value
                    let propertyValue = this.object.get(this.propertyName);
                    if(propertyValue.length === 1) propertyValue = propertyValue[0];
                    // Call the user's callback with the LiveAPI object, property value, and callback data
                    this.callback.call(this.context, this.object, this.propertyName, propertyValue, this.callbackData);
                }
            } catch (error) {
                // Log errors but don't crash the observer
                M4LLibErrors.ErrorHandler.handle(error, 'PropertyObserver.callback', false);
            }
        };
    }

    /**
     * Gets the current ID of the observed object
     * 
     * @returns {number} The current ID
     * 
     * @example
     * const currentId = paramObserver.id;
     * post('Current object ID:', currentId, '\n');
     */
    get id() {
        this._ensureActive();
        return this.object.id;
    }

    /**
     * Gets the current path of the observed object
     * 
     * @returns {string} The current path
     * 
     * @example
     * const currentPath = paramObserver.path;
     * post('Current object path:', currentPath, '\n');
     */
    get path() {
        this._ensureActive();
        return this.object.path;
    }

    /**
     * Gets the current value of the observed property
     * 
     * @returns {*} The current property value
     * 
     * @example
     * const currentValue = paramObserver.value;
     * post('Current property value:', currentValue, '\n');
     */
    get value() {
        this._ensureActive();
        return this.object.get(this.propertyName)[0];
    }

    /**
     * Gets the name of the observed property
     * 
     * @returns {string} The property name
     * 
     * @example
     * const propName = paramObserver.property;
     * post('Observing property:', propName, '\n');
     */
    get property() {
        return this.propertyName;
    }

    /**
     * Temporarily pauses the observer
     * 
     * The observer will stop calling the callback by detaching the property observation.
     * If observeId is enabled, also sets mode to 0.
     * Use resume() to reactivate it.
     * 
     * @example
     * paramObserver.pause();
     * // ... do some work that shouldn't trigger callbacks ...
     * paramObserver.resume();
     */
    pause() {
        if (!this.object) {
            return;
        }
        this.active = false;
        this.object.property = null;
        if (this.observeId) {
            this.object.mode = 0;
        }
    }

    /**
     * Resumes a paused observer
     * 
     * The observer will resume calling the callback when the property changes.
     * If observeId is enabled, also sets mode to 1.
     * 
     * @example
     * paramObserver.resume();
     */
    resume() {
        if (!this.object) {
            return;
        }
        this.active = true;
        this.object.property = this.propertyName;
        if (this.observeId) {
            this.object.mode = 1;
        }
    }

    /**
     * Destroys the observer and cleans up resources
     * 
     * This method should be called when the observer is no longer needed to prevent
     * memory leaks and ensure proper cleanup of LiveAPI resources.
     * 
     * @example
     * // Clean up when done
     * paramObserver.destroy();
     */
    destroy() {
        super.destroy();
        this.pathOrId = null;
        this.propertyName = null;
    }

    _ensureActive() {
        if (!this.active || !this.object) {
            throw new M4LLibErrors.M4LLibError(
                'Observer is inactive or object is null. Call init() to create the observer.',
                'OBSERVER_ERROR',
                { pathOrId: this.pathOrId, propertyName: this.propertyName },
                'PropertyObserver._ensureActive'
            );
        }
        return true;
    }
}

// Export using the Max for Live require system
// This follows the pattern documented in the Max JavaScript User Guide
exports.M4LLib = M4LLib;
exports.IdObserver = IdObserver;
exports.PropertyObserver = PropertyObserver;
exports.ParameterReference = ParameterReference;