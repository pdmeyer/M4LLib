## Classes

<dl>
<dt><a href="#M4LLib">M4LLib</a> ℗</dt>
<dd></dd>
<dt><a href="#BaseObserver">BaseObserver</a></dt>
<dd><p>BaseObserver - Base class for Live object observers</p>
<p>Provides common functionality for observing Live objects, including
active state management, callback handling, and resource cleanup.</p>
</dd>
<dt><a href="#IdObserver">IdObserver</a></dt>
<dd><p>IdObserver - A utility class for monitoring Live objects and managing LiveAPI resources</p>
<p>This class implements the Observer pattern for Live objects, automatically managing
LiveAPI lifecycle and providing a clean interface for monitoring changes.</p>
</dd>
<dt><a href="#ParameterReference">ParameterReference</a></dt>
<dd><p>ParameterReference - A utility class for managing device parameter references</p>
<p>This class provides access to device parameters by name, using a ParameterReference
to maintain a mapping between parameter names and their IDs.</p>
</dd>
<dt><a href="#PropertyObserver">PropertyObserver</a></dt>
<dd><p>PropertyObserver - A utility class for monitoring property changes on Live objects</p>
<p>This class implements the Observer pattern for Live object properties, automatically managing
LiveAPI lifecycle and providing a clean interface for monitoring property changes.</p>
</dd>
</dl>

<a name="M4LLib"></a>

## M4LLib ℗
**Kind**: global class  
**Access**: private  

* [M4LLib](#M4LLib) ℗
            * [.conformId(id)](#M4LLib.conformId) ⇒ <code>number</code>
    * [.iterateIds(id_array, callback)](#M4LLib.iterateIds) ⇒ <code>Array</code>
    * [.withLiveAPI(pathOrId, operation, [context], [args], [methodName])](#M4LLib.withLiveAPI) ⇒ <code>\*</code>
    * [.defer(fn, [context], [args], [delay])](#M4LLib.defer)
    * [.conformPathOrId(pathOrId)](#M4LLib.conformPathOrId) ⇒ <code>string</code> \| <code>null</code>
    * [.getItemIndexFromPath(path, itemType)](#M4LLib.getItemIndexFromPath) ⇒ <code>number</code>
    * [.prefixId(numericId)](#M4LLib.prefixId) ⇒ <code>string</code>
    * [.validateId(id, methodName)](#M4LLib.validateId)
    * [.getObjectProperty(object, property)](#M4LLib.getObjectProperty) ⇒ <code>\*</code>
    * [.getObjectInfo(id)](#M4LLib.getObjectInfo) ⇒ <code>Object</code>
    * [.getChildren(id, childClass)](#M4LLib.getChildren) ⇒ <code>Array.&lt;number&gt;</code> \| <code>null</code>
    * [.getPropertiesForChildren(id, childClass, [childProperties])](#M4LLib.getPropertiesForChildren) ⇒ <code>Object</code> \| <code>null</code>
    * [.getPropertiesForObjects(idArray, [properties], [key])](#M4LLib.getPropertiesForObjects) ⇒ <code>Object</code> \| <code>null</code>
    * [.getDeviceParameterNames(deviceId)](#M4LLib.getDeviceParameterNames) ⇒ <code>Object</code> \| <code>null</code>
    * [.getDeviceParameters(deviceId)](#M4LLib.getDeviceParameters) ⇒ <code>Array.&lt;number&gt;</code> \| <code>null</code>
    * [.getDeviceParameterInfo(deviceId, [properties])](#M4LLib.getDeviceParameterInfo) ⇒ <code>Object</code> \| <code>null</code>
    * [.getThisDeviceId()](#M4LLib.getThisDeviceId) ⇒ <code>number</code> \| <code>null</code>
    * [.getThisTrackId()](#M4LLib.getThisTrackId) ⇒ <code>number</code> \| <code>null</code>
    * [.navigateToDevice()](#M4LLib.navigateToDevice) ⇒ <code>boolean</code>
    * [.dumpNotesToNextEmptyClipForTrack(trackId, notes)](#M4LLib.dumpNotesToNextEmptyClipForTrack) ⇒ <code>number</code> \| <code>null</code>
    * [.dumpNotesToEndOfSessionClipsForTrack(trackId, notes)](#M4LLib.dumpNotesToEndOfSessionClipsForTrack) ⇒ <code>number</code> \| <code>null</code>
    * [.createMidiClipAndAddNotes(clipSlotId, notes)](#M4LLib.createMidiClipAndAddNotes) ⇒ <code>number</code> \| <code>null</code>
    * [.calculateClipLengthFromNotes(notes)](#M4LLib.calculateClipLengthFromNotes) ⇒ <code>number</code>
    * [.addNotesToClip(clipId, notes)](#M4LLib.addNotesToClip) ⇒ <code>boolean</code>
    * [.createNewEmptyMidiClip(length, clipSlotId)](#M4LLib.createNewEmptyMidiClip) ⇒ <code>number</code> \| <code>null</code>
    * [.createNewEmptyClipSlotForTrack(trackId)](#M4LLib.createNewEmptyClipSlotForTrack) ⇒ <code>number</code> \| <code>null</code>
    * [.getNextEmptyClipSlotIdForTrack(trackId, [start_index])](#M4LLib.getNextEmptyClipSlotIdForTrack) ⇒ <code>number</code> \| <code>null</code>
    * [.createNewSceneAtBottom()](#M4LLib.createNewSceneAtBottom) ⇒ <code>number</code> \| <code>null</code>
    * [.getTrackPathFromPath(path)](#M4LLib.getTrackPathFromPath) ⇒ <code>string</code> \| <code>null</code>
    * [.getIdFromPath(path)](#M4LLib.getIdFromPath) ⇒ <code>number</code> \| <code>null</code>
    * [.getPathFromId(id)](#M4LLib.getPathFromId) ⇒ <code>string</code> \| <code>null</code>
    * [.getIdFromObject(object)](#M4LLib.getIdFromObject) ⇒ <code>number</code>
    * [.conformIdArray(id_array)](#M4LLib.conformIdArray) ⇒ <code>Array.&lt;number&gt;</code>
    * [.getLengthFromIdArray(id_array)](#M4LLib.getLengthFromIdArray) ⇒ <code>number</code>
    * [.getItemFromIdArray(id_array, index)](#M4LLib.getItemFromIdArray) ⇒ <code>number</code> \| <code>null</code>
    * [.validateObjectType(object, objectType, methodName)](#M4LLib.validateObjectType) ⇒ <code>boolean</code>
    * [.objToDict(obj, dict)](#M4LLib.objToDict) ⇒ <code>Dict</code>
    * [.dictToObj(dict)](#M4LLib.dictToObj) ⇒ <code>Object</code>

### M4LLib.conformId(id) ⇒ <code>number</code>
Parses and normalizes various ID formats to a consistent format

**Kind**: static method of [<code>M4LLib</code>](#M4LLib)  
**Returns**: <code>number</code> - The numeric ID  
**Throws**:

- <code>M4LLibError</code> If the id parameter is invalid, cannot be parsed, or the operation fails


| Param | Type | Description |
| --- | --- | --- |
| id | <code>string</code> \| <code>number</code> \| <code>Array</code> | The ID to parse (can be string, number, or array) |

**Example**  
```javascript
M4LLib.conformId("id 123");     // Returns: 123
M4LLib.conformId(123);          // Returns: 123
M4LLib.conformId(["id", 123]);  // Returns: 123
M4LLib.conformId([123]);        // Returns: 123
```
<a name="M4LLib.iterateIds"></a>

### M4LLib.iterateIds(id_array, callback) ⇒ <code>Array</code>
Iterates over an array of IDs

**Kind**: static method of [<code>M4LLib</code>](#M4LLib)  
**Returns**: <code>Array</code> - An array containing the results of calling the callback function for each ID  

| Param | Type | Description |
| --- | --- | --- |
| id_array | <code>Array</code> | The array of IDs to iterate over (can be in "id N" format or just numbers) |
| callback | <code>function</code> | The function to call for each ID |

**Example**  
```javascript
M4LLib.iterateIds([id, 1, id, 2, id, 3], (id) => {
    post('ID:', id, '\n');
});
```
<a name="M4LLib.withLiveAPI"></a>

### M4LLib.withLiveAPI(pathOrId, operation, [context], [args], [methodName]) ⇒ <code>\*</code>
Executes a function with a LiveAPI object and ensures proper cleanup.
This implements the RAII pattern for LiveAPI objects and works with any Live object type.

**Kind**: static method of [<code>M4LLib</code>](#M4LLib)  
**Returns**: <code>\*</code> - The return value of the operation function  
**Throws**:

- <code>M4LLibError</code> If the operation fails, LiveAPI creation fails, operation parameter is not a function, or the operation fails


| Param | Type | Default | Description |
| --- | --- | --- | --- |
| pathOrId | <code>string</code> \| <code>number</code> |  | The path or ID to create the LiveAPI object from. Numeric IDs are automatically converted to "id N" format for LiveAPI. |
| operation | <code>function</code> |  | The function to execute with the LiveAPI object |
| [context] | <code>Object</code> | <code></code> | The context (this) to use when executing the operation |
| [args] | <code>Array</code> | <code>[]</code> | Arguments to pass to the operation function |
| [methodName] | <code>string</code> | <code>&quot;&#x27;M4LLib.withLiveAPI&#x27;&quot;</code> | The name of the method for error handling |

**Example**  
```javascript
// Get a track property
const trackName = M4LLib.withLiveAPI(trackId, (track) => {
    return track.get('name');
});

// Set a device parameter
M4LLib.withLiveAPI(deviceId, (device) => {
    device.set('parameters 0', 0.5);
});

// Call a song method
M4LLib.withLiveAPI('live_set', (song) => {
    song.call('create_scene', -1);
});

// Work with application view
const viewInfo = M4LLib.withLiveAPI('live_app view', (view) => {
    return view.get('focused_view');
});

// Works with both numeric IDs and "id N" format
const trackName = M4LLib.withLiveAPI(123, (track) => {
    return track.get('name');
});

// With context and arguments
const result = M4LLib.withLiveAPI(trackId, function(track, value) {
    track.set('name', this.prefix + value);
}, { prefix: 'My_' }, [trackName]);
```
<a name="M4LLib.defer"></a>

### M4LLib.defer(fn, [context], [args], [delay])
Schedules a function to be executed with a delay using Max's Task system.
This is useful for avoiding Ableton Live's restrictions on triggering certain operations
in response to notifications.

**Kind**: static method of [<code>M4LLib</code>](#M4LLib)  
**Throws**:

- <code>M4LLibError</code> If the function parameter is not a function or the operation fails


| Param | Type | Default | Description |
| --- | --- | --- | --- |
| fn | <code>function</code> |  | The function to execute |
| [context] | <code>Object</code> | <code></code> | The context (this) to use when executing the function |
| [args] | <code>Array</code> | <code>[]</code> | Arguments to pass to the function |
| [delay] | <code>number</code> | <code>0</code> | Delay in milliseconds before execution (default: 0) |

**Example**  
```javascript
// Defer a function call with no delay
M4LLib.defer(() => {
    post("This runs in a lower priority thread\n");
});

// Defer with context and arguments
M4LLib.defer(myFunction, this, [arg1, arg2], 100);
```
<a name="M4LLib.conformPathOrId"></a>

### M4LLib.conformPathOrId(pathOrId) ⇒ <code>string</code> \| <code>null</code>
Validates and normalizes a path or ID

**Kind**: static method of [<code>M4LLib</code>](#M4LLib)  
**Returns**: <code>string</code> \| <code>null</code> - The validated and normalized path or ID, or null if the operation fails  

| Param | Type | Description |
| --- | --- | --- |
| pathOrId | <code>string</code> \| <code>number</code> | The path or ID to validate |

<a name="M4LLib.getItemIndexFromPath"></a>

### M4LLib.getItemIndexFromPath(path, itemType) ⇒ <code>number</code>
Gets the index of an item from a path

**Kind**: static method of [<code>M4LLib</code>](#M4LLib)  
**Returns**: <code>number</code> - The index of the item as a number  
**Throws**:

- <code>M4LLibError</code> If the item type is invalid or the operation fails


| Param | Type | Description |
| --- | --- | --- |
| path | <code>string</code> | The path to get the item index from |
| itemType | <code>string</code> | The type of item to get the index of |

**Example**  
```javascript
const itemIndex = M4LLib.getItemIndexFromPath("live_set tracks 0", "tracks");
// Returns: "0"
```
<a name="M4LLib.prefixId"></a>

### M4LLib.prefixId(numericId) ⇒ <code>string</code>
Adds the "id " prefix to a numeric ID

**Kind**: static method of [<code>M4LLib</code>](#M4LLib)  
**Returns**: <code>string</code> - The ID with "id " prefix  
**Throws**:

- <code>M4LLibError</code> If the numericId parameter is not a number or the operation fails


| Param | Type | Description |
| --- | --- | --- |
| numericId | <code>number</code> | The numeric ID to prefix |

**Example**  
```javascript
M4LLib.prefixId(123); // Returns: "id 123"
```
<a name="M4LLib.validateId"></a>

### M4LLib.validateId(id, methodName)
Validates that an ID is a number

**Kind**: static method of [<code>M4LLib</code>](#M4LLib)  
**Throws**:

- <code>M4LLibError</code> If the id parameter is invalid or the operation fails


| Param | Type | Description |
| --- | --- | --- |
| id | <code>string</code> \| <code>number</code> \| <code>Array</code> | The ID to validate |
| methodName | <code>string</code> | The name of the calling method for error context |

<a name="M4LLib.getObjectProperty"></a>

### M4LLib.getObjectProperty(object, property) ⇒ <code>\*</code>
Gets a property value from a LiveAPI object

**Kind**: static method of [<code>M4LLib</code>](#M4LLib)  
**Returns**: <code>\*</code> - The property value, or null if the property is not accessible  

| Param | Type | Description |
| --- | --- | --- |
| object | <code>Object</code> | The LiveAPI object to get the property from |
| property | <code>string</code> | The name of the property to get |

<a name="M4LLib.getObjectInfo"></a>

### M4LLib.getObjectInfo(id) ⇒ <code>Object</code>
Gets detailed information about a Live object

**Kind**: static method of [<code>M4LLib</code>](#M4LLib)  
**Returns**: <code>Object</code> - An object containing the parsed info string with properties and their types  

| Param | Type | Description |
| --- | --- | --- |
| id | <code>string</code> \| <code>number</code> | The ID of the object to get information for |

<a name="M4LLib.getChildren"></a>

### M4LLib.getChildren(id, childClass) ⇒ <code>Array.&lt;number&gt;</code> \| <code>null</code>
Gets the children of a specified class from a parent object

**Kind**: static method of [<code>M4LLib</code>](#M4LLib)  
**Returns**: <code>Array.&lt;number&gt;</code> \| <code>null</code> - An array of child IDs, or null if the operation fails  

| Param | Type | Description |
| --- | --- | --- |
| id | <code>string</code> \| <code>number</code> | The ID of the parent object to get children from |
| childClass | <code>string</code> | The class name of the children to retrieve (e.g., 'parameters', 'tracks') |

<a name="M4LLib.getPropertiesForChildren"></a>

### M4LLib.getPropertiesForChildren(id, childClass, [childProperties]) ⇒ <code>Object</code> \| <code>null</code>
Gets properties for all children of a specified class from a parent object

**Kind**: static method of [<code>M4LLib</code>](#M4LLib)  
**Returns**: <code>Object</code> \| <code>null</code> - An object where keys are child IDs and values are objects containing the requested properties, or null if the operation fails  
**Throws**:

- <code>M4LLibError</code> If the parent ID is invalid, child class is not valid for the parent, or the operation fails


| Param | Type | Default | Description |
| --- | --- | --- | --- |
| id | <code>string</code> \| <code>number</code> |  | The ID of the parent object to get children from |
| childClass | <code>string</code> |  | The class name of the children to retrieve (e.g., 'parameters', 'tracks') |
| [childProperties] | <code>Array.&lt;string&gt;</code> | <code></code> | Array of property names to retrieve for each child. If null, uses all valid properties |

**Example**  
```javascript
// Get all parameter properties for a device
const deviceParams = M4LLib.getPropertiesForChildren(deviceId, 'parameters');
// Returns: { "id 1": { name: "Volume", value: 0.5 }, "id 2": { name: "Pan", value: 0 } }
```
**Example**  
```javascript
// Get specific properties for track children
const trackInfo = M4LLib.getPropertiesForChildren(liveSetId, 'tracks', ['name', 'color']);
// Returns: { "id 1": { name: "Audio Track", color: 0 }, "id 2": { name: "MIDI Track", color: 1 } }
```
<a name="M4LLib.getPropertiesForObjects"></a>

### M4LLib.getPropertiesForObjects(idArray, [properties], [key]) ⇒ <code>Object</code> \| <code>null</code>
Gets properties for an array of object IDs

**Kind**: static method of [<code>M4LLib</code>](#M4LLib)  
**Returns**: <code>Object</code> \| <code>null</code> - An object where keys are object IDs and values are objects containing the requested properties, or null if the operation fails

Note: If you specify a key, make sure it is unique for each object in the idArray. Otherwise, the properties will be overwritten.  

| Param | Type | Default | Description |
| --- | --- | --- | --- |
| idArray | <code>Array.&lt;number&gt;</code> |  | Array of object IDs to get properties for |
| [properties] | <code>Array.&lt;string&gt;</code> | <code></code> | Array of property names to retrieve. If null, uses all valid properties |
| [key] | <code>string</code> | <code>&quot;&#x27;id&#x27;&quot;</code> | The key to use for the object IDs. |

<a name="M4LLib.getDeviceParameterNames"></a>

### M4LLib.getDeviceParameterNames(deviceId) ⇒ <code>Object</code> \| <code>null</code>
Gets the names of the parameters for a device

**Kind**: static method of [<code>M4LLib</code>](#M4LLib)  
**Returns**: <code>Object</code> \| <code>null</code> - An object where keys are parameter IDs and values are objects containing {name: string, id: number}, or null if the operation fails  

| Param | Type | Description |
| --- | --- | --- |
| deviceId | <code>string</code> \| <code>number</code> | The ID of the device to get the parameters for |

<a name="M4LLib.getDeviceParameters"></a>

### M4LLib.getDeviceParameters(deviceId) ⇒ <code>Array.&lt;number&gt;</code> \| <code>null</code>
Gets the parameter IDs for a device

**Kind**: static method of [<code>M4LLib</code>](#M4LLib)  
**Returns**: <code>Array.&lt;number&gt;</code> \| <code>null</code> - An array of parameter IDs, or null if the operation fails  

| Param | Type | Description |
| --- | --- | --- |
| deviceId | <code>string</code> \| <code>number</code> | The ID of the device to get the parameters for |

<a name="M4LLib.getDeviceParameterInfo"></a>

### M4LLib.getDeviceParameterInfo(deviceId, [properties]) ⇒ <code>Object</code> \| <code>null</code>
Gets parameter information for a device

**Kind**: static method of [<code>M4LLib</code>](#M4LLib)  
**Returns**: <code>Object</code> \| <code>null</code> - An object where keys are parameter IDs and values are objects containing the requested properties, or null if the operation fails  

| Param | Type | Default | Description |
| --- | --- | --- | --- |
| deviceId | <code>string</code> \| <code>number</code> |  | The ID of the device to get the parameters for |
| [properties] | <code>Array.&lt;string&gt;</code> | <code>[]</code> | Array of property names to retrieve for each parameter |

<a name="M4LLib.getThisDeviceId"></a>

### M4LLib.getThisDeviceId() ⇒ <code>number</code> \| <code>null</code>
Gets the ID of the current device

**Kind**: static method of [<code>M4LLib</code>](#M4LLib)  
**Returns**: <code>number</code> \| <code>null</code> - The device ID, or null if the operation fails  
**Throws**:

- <code>M4LLibError</code> If the operation fails

<a name="M4LLib.getThisTrackId"></a>

### M4LLib.getThisTrackId() ⇒ <code>number</code> \| <code>null</code>
Gets the track ID of the current device's track

**Kind**: static method of [<code>M4LLib</code>](#M4LLib)  
**Returns**: <code>number</code> \| <code>null</code> - The track ID, or null if the operation fails  
**Throws**:

- <code>M4LLibError</code> If unable to access the current device or track or if the operation fails

**Example**  
```javascript
const trackId = M4LLib.getThisTrackId();
// Returns: "id 123"
```
<a name="M4LLib.navigateToDevice"></a>

### M4LLib.navigateToDevice() ⇒ <code>boolean</code>
Navigates to the device view

**Kind**: static method of [<code>M4LLib</code>](#M4LLib)  
**Returns**: <code>boolean</code> - True if the navigation was successful, false otherwise  
**Throws**:

- <code>M4LLibError</code> If device ID is invalid, navigation fails, or the operation fails

<a name="M4LLib.dumpNotesToNextEmptyClipForTrack"></a>

### M4LLib.dumpNotesToNextEmptyClipForTrack(trackId, notes) ⇒ <code>number</code> \| <code>null</code>
Dumps notes to the first empty clip slot for a specified track. If there is no next empty clip slot, it creates a new scene.

**Kind**: static method of [<code>M4LLib</code>](#M4LLib)  
**Returns**: <code>number</code> \| <code>null</code> - The ID of the created clip, or null if creation fails  
**Throws**:

- <code>M4LLibError</code> If track cannot have MIDI clips, notes format is invalid, any operation fails, or the operation fails


| Param | Type | Description |
| --- | --- | --- |
| trackId | <code>string</code> \| <code>number</code> | The track ID to create the clip in |
| notes | <code>Object</code> | Object containing notes data with 'notes' key |
| notes.notes | <code>Array</code> | Array of note objects to add to the clip |

**Example**  
```javascript
const notes = { notes: [{ pitch: 60, start_time: 0, duration: 1, velocity: 100 }] };
const clipId = M4LLib.dumpNotesToNextEmptyClipForTrack(trackId, notes);
```
<a name="M4LLib.dumpNotesToEndOfSessionClipsForTrack"></a>

### M4LLib.dumpNotesToEndOfSessionClipsForTrack(trackId, notes) ⇒ <code>number</code> \| <code>null</code>
Dumps notes to the end of the session clips for a specified track.

Similar to dumpNotesToNextEmptyClipForTrack, but instead of creatin the clip at the first empty clip slot,
it finds the last clip slot that is occupied with a clip, then creates a new clip in the next slot after that.
When necessary it also creates a new scene.

**Kind**: static method of [<code>M4LLib</code>](#M4LLib)  
**Returns**: <code>number</code> \| <code>null</code> - The ID of the created clip, or null if creation fails  
**Throws**:

- <code>M4LLibError</code> If track cannot have MIDI clips, notes format is invalid, any operation fails, or the operation fails


| Param | Type | Description |
| --- | --- | --- |
| trackId | <code>string</code> \| <code>number</code> | The track ID to dump the notes to |
| notes | <code>Object</code> | Object containing notes data |
| notes.notes | <code>Array</code> | Array of note objects to add |

<a name="M4LLib.createMidiClipAndAddNotes"></a>

### M4LLib.createMidiClipAndAddNotes(clipSlotId, notes) ⇒ <code>number</code> \| <code>null</code>
Creates a new MIDI clip and adds notes to it

**Kind**: static method of [<code>M4LLib</code>](#M4LLib)  
**Returns**: <code>number</code> \| <code>null</code> - The ID of the created clip, or null if creation fails  

| Param | Type | Description |
| --- | --- | --- |
| clipSlotId | <code>string</code> \| <code>number</code> | The clip slot ID to create the clip in |
| notes | <code>Object</code> | Object containing notes data |
| notes.notes | <code>Array</code> | Array of note objects to add |

<a name="M4LLib.calculateClipLengthFromNotes"></a>

### M4LLib.calculateClipLengthFromNotes(notes) ⇒ <code>number</code>
Calculates the minimal clip length to contain all notes, min 1 beat.

**Kind**: static method of [<code>M4LLib</code>](#M4LLib)  
**Returns**: <code>number</code> - The minimal clip length  
**Throws**:

- <code>M4LLibError</code> If the notes parameter is invalid or the operation fails


| Param | Type | Description |
| --- | --- | --- |
| notes | <code>Array</code> | Array of note objects |

<a name="M4LLib.addNotesToClip"></a>

### M4LLib.addNotesToClip(clipId, notes) ⇒ <code>boolean</code>
Adds notes to an existing MIDI clip

**Kind**: static method of [<code>M4LLib</code>](#M4LLib)  
**Returns**: <code>boolean</code> - True if the notes were added to the clip, false otherwise  
**Throws**:

- <code>M4LLibError</code> If notes object format is invalid, clip ID is invalid or the operation fails


| Param | Type | Description |
| --- | --- | --- |
| clipId | <code>string</code> \| <code>number</code> | The ID of the clip to add notes to |
| notes | <code>Object</code> | Object containing notes data |
| notes.notes | <code>Array</code> | Array of note objects to add |

**Example**  
```javascript
const notes = { notes: [{ pitch: 60, start_time: 0, duration: 1, velocity: 100 }] };
M4LLib.addNotesToClip(clipId, notes);
```
<a name="M4LLib.createNewEmptyMidiClip"></a>

### M4LLib.createNewEmptyMidiClip(length, clipSlotId) ⇒ <code>number</code> \| <code>null</code>
Creates a new empty MIDI clip in a specified clip slot

**Kind**: static method of [<code>M4LLib</code>](#M4LLib)  
**Returns**: <code>number</code> \| <code>null</code> - The ID of the created clip, or null if creation fails  
**Throws**:

- <code>M4LLibError</code> If unable to get track path from clip slot path, clip creation fails, or the operation fails


| Param | Type | Description |
| --- | --- | --- |
| length | <code>number</code> | The length of the clip in beats |
| clipSlotId | <code>string</code> \| <code>number</code> | The clip slot ID to create the clip in |

**Example**  
```javascript
const clipId = M4LLib.createNewEmptyMidiClip(4, clipSlotId);
// Creates a 4-beat MIDI clip
```
<a name="M4LLib.createNewEmptyClipSlotForTrack"></a>

### M4LLib.createNewEmptyClipSlotForTrack(trackId) ⇒ <code>number</code> \| <code>null</code>
Creates a new empty clip slot for a specified track

**Kind**: static method of [<code>M4LLib</code>](#M4LLib)  
**Returns**: <code>number</code> \| <code>null</code> - The ID of the created clip slot, or null if creation fails  
**Throws**:

- <code>M4LLibError</code> If track cannot have MIDI clips, clip slot creation fails, or the operation fails


| Param | Type | Description |
| --- | --- | --- |
| trackId | <code>string</code> \| <code>number</code> | The track ID to create the clip slot in |

**Example**  
```javascript
const clipSlotId = M4LLib.createNewEmptyClipSlotForTrack(trackId);
```
<a name="M4LLib.getNextEmptyClipSlotIdForTrack"></a>

### M4LLib.getNextEmptyClipSlotIdForTrack(trackId, [start_index]) ⇒ <code>number</code> \| <code>null</code>
Finds the next empty clip slot for a specified track

**Kind**: static method of [<code>M4LLib</code>](#M4LLib)  
**Returns**: <code>number</code> \| <code>null</code> - The ID of the next empty clip slot, or null if none found  
**Throws**:

- <code>M4LLibError</code> If track ID is invalid or the track cannot have MIDI clips


| Param | Type | Default | Description |
| --- | --- | --- | --- |
| trackId | <code>string</code> \| <code>number</code> |  | The track ID to search for empty clip slots |
| [start_index] | <code>number</code> | <code>0</code> | The starting index to search from |

**Example**  
```javascript
const emptySlotId = M4LLib.getNextEmptyClipSlotIdForTrack(trackId, 2);
// Starts searching from index 2
```
<a name="M4LLib.createNewSceneAtBottom"></a>

### M4LLib.createNewSceneAtBottom() ⇒ <code>number</code> \| <code>null</code>
Creates a new scene at the bottom of the scene list

**Kind**: static method of [<code>M4LLib</code>](#M4LLib)  
**Returns**: <code>number</code> \| <code>null</code> - The index of the new scene, or null if creation fails  
**Throws**:

- <code>M4LLibError</code> If scene creation fails or the operation fails

<a name="M4LLib.getTrackPathFromPath"></a>

### M4LLib.getTrackPathFromPath(path) ⇒ <code>string</code> \| <code>null</code>
Extracts the track path from a full path string

**Kind**: static method of [<code>M4LLib</code>](#M4LLib)  
**Returns**: <code>string</code> \| <code>null</code> - The track path (e.g., "live_set tracks 0"), or null if invalid  
**Throws**:

- <code>M4LLibError</code> If path is not a string, doesn't contain expected structure, or the operation fails


| Param | Type | Description |
| --- | --- | --- |
| path | <code>string</code> | The full path string (e.g., "live_set tracks 0 clip_slots 0") |

**Example**  
```javascript
const trackPath = M4LLib.getTrackPathFromPath("live_set tracks 0 clip_slots 0");
// Returns: "live_set tracks 0"
```
<a name="M4LLib.getIdFromPath"></a>

### M4LLib.getIdFromPath(path) ⇒ <code>number</code> \| <code>null</code>
Gets the ID from a path

**Kind**: static method of [<code>M4LLib</code>](#M4LLib)  
**Returns**: <code>number</code> \| <code>null</code> - The ID, or null if the operation fails  
**Throws**:

- <code>M4LLibError</code> If path is not a string or the operation fails


| Param | Type | Description |
| --- | --- | --- |
| path | <code>string</code> | The path to get the ID from |

<a name="M4LLib.getPathFromId"></a>

### M4LLib.getPathFromId(id) ⇒ <code>string</code> \| <code>null</code>
Gets the path from an object ID

**Kind**: static method of [<code>M4LLib</code>](#M4LLib)  
**Returns**: <code>string</code> \| <code>null</code> - The path of the object, or null if the operation fails  

| Param | Type | Description |
| --- | --- | --- |
| id | <code>string</code> \| <code>number</code> | The ID of the object to get the path for |

<a name="M4LLib.getIdFromObject"></a>

### M4LLib.getIdFromObject(object) ⇒ <code>number</code>
Gets the ID from a LiveAPI object

**Kind**: static method of [<code>M4LLib</code>](#M4LLib)  
**Returns**: <code>number</code> - The ID of the object  
**Throws**:

- <code>M4LLibError</code> If the object parameter is invalid or the operation fails


| Param | Type | Description |
| --- | --- | --- |
| object | <code>Object</code> | The LiveAPI object to get the ID from |

**Example**  
```javascript
const track = new LiveAPI(trackId);
const id = M4LLib.getIdFromObject(track);
track.freepeer();
```
<a name="M4LLib.conformIdArray"></a>

### M4LLib.conformIdArray(id_array) ⇒ <code>Array.&lt;number&gt;</code>
Converts an array of mixed ID formats to an array of numeric IDs

**Kind**: static method of [<code>M4LLib</code>](#M4LLib)  
**Returns**: <code>Array.&lt;number&gt;</code> - An array containing only the numeric IDs  

| Param | Type | Description |
| --- | --- | --- |
| id_array | <code>Array</code> | The array of IDs to convert (can be in "id N" format or just numbers) |

<a name="M4LLib.getLengthFromIdArray"></a>

### M4LLib.getLengthFromIdArray(id_array) ⇒ <code>number</code>
Gets the number of objects in an array of Live Object IDs (such as returned by .children)

**Kind**: static method of [<code>M4LLib</code>](#M4LLib)  
**Returns**: <code>number</code> - The length of the array  

| Param | Type | Description |
| --- | --- | --- |
| id_array | <code>Array</code> | The array of IDs to get the length of |

<a name="M4LLib.getItemFromIdArray"></a>

### M4LLib.getItemFromIdArray(id_array, index) ⇒ <code>number</code> \| <code>null</code>
Gets an item from an array of Live Object IDs (such as returned by .children)

**Kind**: static method of [<code>M4LLib</code>](#M4LLib)  
**Returns**: <code>number</code> \| <code>null</code> - The item, or null if the operation fails  

| Param | Type | Description |
| --- | --- | --- |
| id_array | <code>Array</code> | The array of IDs to get the item from |
| index | <code>number</code> | The index of the item to get |

<a name="M4LLib.validateObjectType"></a>

### M4LLib.validateObjectType(object, objectType, methodName) ⇒ <code>boolean</code>
Validates that an object is a LiveAPI object and of a specific type

**Kind**: static method of [<code>M4LLib</code>](#M4LLib)  
**Returns**: <code>boolean</code> - True if the object is a LiveAPI object and of the specified type, false otherwise  
**Throws**:

- <code>M4LLibError</code> If the object parameter is invalid or the operation fails


| Param | Type | Description |
| --- | --- | --- |
| object | <code>Object</code> | The object to validate |
| objectType | <code>string</code> | The expected type of the object (e.g. 'Track', 'ClipSlot', 'Scene', 'DeviceParameter') |
| methodName | <code>string</code> | The name of the calling method for error context |

<a name="M4LLib.objToDict"></a>

### M4LLib.objToDict(obj, dict) ⇒ <code>Dict</code>
Javascript object to Max dictionary

**Kind**: static method of [<code>M4LLib</code>](#M4LLib)  
**Returns**: <code>Dict</code> - The Max dictionary containing the converted object

 Note: Dictionaries are not automatically freed by the JS garbage collector, 
 so it is your responsibility to free them using Dict.freepeer() when you are done using them.  

| Param | Type | Default | Description |
| --- | --- | --- | --- |
| obj | <code>Object</code> |  | The Javascript object to convert to a Max dictionary |
| dict | <code>Dict</code> | <code></code> | The Max dictionary to convert the object to (optional) |

<a name="M4LLib.dictToObj"></a>

### M4LLib.dictToObj(dict) ⇒ <code>Object</code>
Max dictionary to Javascript object

**Kind**: static method of [<code>M4LLib</code>](#M4LLib)  
**Returns**: <code>Object</code> - The Javascript object containing the converted dictionary

 Note: Dictionaries are not automatically freed by the JS garbage collector, 
 so it is your responsibility to free them using Dict.freepeer() when you are done using them.  

| Param | Type | Description |
| --- | --- | --- |
| dict | <code>Dict</code> | The Max dictionary to convert to a Javascript object |

<a name="BaseObserver"></a>

## *BaseObserver*
BaseObserver - Base class for Live object observers

Provides common functionality for observing Live objects, including
active state management, callback handling, and resource cleanup.

**Kind**: global abstract class  
**Since**: 1.0.0  

* *[BaseObserver](#BaseObserver)*
    * *[new BaseObserver(callback, [context], [callbackData])](#new_BaseObserver_new)*
    * *[.active](#BaseObserver+active) ⇒ <code>boolean</code>*
    * *[.active](#BaseObserver+active)*
    * *[.destroy()](#BaseObserver+destroy)*
    * *[._ensureActive()](#BaseObserver+_ensureActive)*

<a name="new_BaseObserver_new"></a>

### *new BaseObserver(callback, [context], [callbackData])*
Creates a new BaseObserver instance


| Param | Type | Default | Description |
| --- | --- | --- | --- |
| callback | <code>function</code> |  | The function to call when the observed object changes |
| [context] | <code>Object</code> | <code></code> | The context (this) to use when calling the callback |
| [callbackData] | <code>Object</code> | <code></code> | Data object passed to callback |

<a name="BaseObserver+active"></a>

### *baseObserver.active ⇒ <code>boolean</code>*
Checks if the observer is currently active

**Kind**: instance property of [<code>BaseObserver</code>](#BaseObserver)  
**Returns**: <code>boolean</code> - True if the observer is active, false otherwise  
<a name="BaseObserver+active"></a>

### *baseObserver.active*
Sets the active state

**Kind**: instance property of [<code>BaseObserver</code>](#BaseObserver)  
**Access**: protected  

| Param | Type | Description |
| --- | --- | --- |
| value | <code>boolean</code> | The active state |

<a name="BaseObserver+destroy"></a>

### *baseObserver.destroy()*
Destroys the observer and cleans up resources

This method should be called when the observer is no longer needed to prevent
memory leaks and ensure proper cleanup of LiveAPI resources.

**Kind**: instance method of [<code>BaseObserver</code>](#BaseObserver)  
<a name="BaseObserver+_ensureActive"></a>

### *baseObserver.\_ensureActive()*
Ensures the observer is active and object is available

**Kind**: instance method of [<code>BaseObserver</code>](#BaseObserver)  
**Throws**:

- <code>M4LLibError</code> If observer is inactive or object is null

**Access**: protected  
<a name="IdObserver"></a>

## IdObserver
IdObserver - A utility class for monitoring Live objects and managing LiveAPI resources

This class implements the Observer pattern for Live objects, automatically managing
LiveAPI lifecycle and providing a clean interface for monitoring changes.

**Kind**: global class  
**Since**: 1.0.0  

* [IdObserver](#IdObserver)
    * [new IdObserver(pathOrId, callback, [context], [callbackData])](#new_IdObserver_new)
    * [.id](#IdObserver+id) ⇒ <code>number</code>
    * [.path](#IdObserver+path) ⇒ <code>string</code>
    * [._createCallbackWrapper()](#IdObserver+_createCallbackWrapper) ⇒ <code>function</code> ℗
    * [.pause()](#IdObserver+pause)
    * [.resume()](#IdObserver+resume)
    * [.destroy()](#IdObserver+destroy)

<a name="new_IdObserver_new"></a>

### new IdObserver(pathOrId, callback, [context], [callbackData])
Tracks the ID of the object at a given path. 
This class uses 'mode 1' of LiveAPI, which means that it follows the path rather than the object.
For this reason, it is meant to be used particularly with non-canonical paths like `live_set view detail_clip`.

**Throws**:

- <code>M4LLibError</code> If pathOrId is invalid or callback is not a function


| Param | Type | Default | Description |
| --- | --- | --- | --- |
| pathOrId | <code>string</code> \| <code>number</code> |  | The Live path or object ID to monitor (e.g., 'live_set view detail_clip' or 123) |
| callback | <code>function</code> |  | The function to call when the observed object changes |
| [context] | <code>Object</code> | <code></code> | The context (this) to use when calling the callback |
| [callbackData] | <code>Object</code> | <code></code> | Data object passed to callback |

**Example**  
```javascript
// Monitor detail clip changes
const detailClipObserver = new IdObserver(
    'live_set view detail_clip',
    (detailClip) => {
        post('Detail clip changed:', detailClip.id, '\n');
    }
);

// Monitor with context and callback data
const trackObserver = new IdObserver(
    'live_set tracks 0',
    function(track, callbackData) {
        post('Track changed:', track.get('name'), 'Custom data:', callbackData, '\n');
    },
    this,
    { customValue: 'myCustomValue' }
);
```
<a name="IdObserver+id"></a>

### idObserver.id ⇒ <code>number</code>
Gets the current ID of the observed object

**Kind**: instance property of [<code>IdObserver</code>](#IdObserver)  
**Returns**: <code>number</code> - The current ID  
**Example**  
```javascript
const currentId = detailClipObserver.id;
if (currentId !== 0) {
    post('Current detail clip ID:', currentId, '\n');
}
```
<a name="IdObserver+path"></a>

### idObserver.path ⇒ <code>string</code>
Gets the current path of the observed object

**Kind**: instance property of [<code>IdObserver</code>](#IdObserver)  
**Returns**: <code>string</code> - The current path  
**Example**  
```javascript
const currentPath = detailClipObserver.path;
post('Current detail clip path:', currentPath, '\n');
```
<a name="IdObserver+_createCallbackWrapper"></a>

### idObserver.\_createCallbackWrapper() ⇒ <code>function</code> ℗
Creates a wrapper function that calls the user's callback with proper error handling

**Kind**: instance method of [<code>IdObserver</code>](#IdObserver)  
**Returns**: <code>function</code> - The wrapped callback function  
**Access**: private  
<a name="IdObserver+pause"></a>

### idObserver.pause()
Temporarily pauses the observer

The observer will stop calling the callback but maintains its LiveAPI connection.
Use resume() to reactivate it.

**Kind**: instance method of [<code>IdObserver</code>](#IdObserver)  
**Example**  
```javascript
detailClipObserver.pause();
// ... do some work that shouldn't trigger callbacks ...
detailClipObserver.resume();
```
<a name="IdObserver+resume"></a>

### idObserver.resume()
Resumes a paused observer

The observer will resume calling the callback when the observed object changes.

**Kind**: instance method of [<code>IdObserver</code>](#IdObserver)  
**Example**  
```javascript
detailClipObserver.resume();
```
<a name="IdObserver+destroy"></a>

### idObserver.destroy()
Destroys the observer and cleans up resources

This method should be called when the observer is no longer needed to prevent
memory leaks and ensure proper cleanup of LiveAPI resources.

**Kind**: instance method of [<code>IdObserver</code>](#IdObserver)  
**Example**  
```javascript
// Clean up when done
detailClipObserver.destroy();
```
<a name="ParameterReference"></a>

## ParameterReference
ParameterReference - A utility class for managing device parameter references

This class provides access to device parameters by name, using a ParameterReference
to maintain a mapping between parameter names and their IDs.

**Kind**: global class  
**Since**: 1.0.0  

* [ParameterReference](#ParameterReference)
    * [new ParameterReference([init], [devicePath])](#new_ParameterReference_new)
    * [.devicePath](#ParameterReference+devicePath) ⇒ <code>string</code>
    * [.devicePath](#ParameterReference+devicePath)
    * [.parameters](#ParameterReference+parameters) ⇒ <code>Object</code>
    * [.init()](#ParameterReference+init)
    * [._validateDevice()](#ParameterReference+_validateDevice) ℗
    * [.update()](#ParameterReference+update)
    * [.get(paramName)](#ParameterReference+get) ⇒ <code>Object</code> \| <code>null</code>

<a name="new_ParameterReference_new"></a>

### new ParameterReference([init], [devicePath])
Creates a new ParameterReference instance


| Param | Type | Default | Description |
| --- | --- | --- | --- |
| [init] | <code>boolean</code> | <code>false</code> | If true, immediately calls init() |
| [devicePath] | <code>string</code> | <code>&quot;&#x27;live_set this_device&#x27;&quot;</code> | Path to the device to reference |

<a name="ParameterReference+devicePath"></a>

### parameterReference.devicePath ⇒ <code>string</code>
Gets the current device path

**Kind**: instance property of [<code>ParameterReference</code>](#ParameterReference)  
**Returns**: <code>string</code> - The device path  
<a name="ParameterReference+devicePath"></a>

### parameterReference.devicePath
Sets the device path

**Kind**: instance property of [<code>ParameterReference</code>](#ParameterReference)  
**Throws**:

- <code>M4LLibError</code> If path is invalid


| Param | Type | Description |
| --- | --- | --- |
| path | <code>string</code> | The new device path |

<a name="ParameterReference+parameters"></a>

### parameterReference.parameters ⇒ <code>Object</code>
Gets the parameters object

**Kind**: instance property of [<code>ParameterReference</code>](#ParameterReference)  
**Returns**: <code>Object</code> - Object mapping parameter names to {id, name} objects  
<a name="ParameterReference+init"></a>

### parameterReference.init()
Initializes the ParameterReference by creating a LiveAPI connection to the device
and validating that the path points to a Device object.

**Kind**: instance method of [<code>ParameterReference</code>](#ParameterReference)  
**Throws**:

- <code>M4LLibError</code> If the path does not point to a Device

<a name="ParameterReference+_validateDevice"></a>

### parameterReference.\_validateDevice() ℗
Validates that the LiveAPI object points to a Device

**Kind**: instance method of [<code>ParameterReference</code>](#ParameterReference)  
**Throws**:

- <code>M4LLibError</code> If the object is not a Device

**Access**: private  
<a name="ParameterReference+update"></a>

### parameterReference.update()
Updates the parameters mapping by querying the device

**Kind**: instance method of [<code>ParameterReference</code>](#ParameterReference)  
<a name="ParameterReference+get"></a>

### parameterReference.get(paramName) ⇒ <code>Object</code> \| <code>null</code>
Gets parameter information by name

**Kind**: instance method of [<code>ParameterReference</code>](#ParameterReference)  
**Returns**: <code>Object</code> \| <code>null</code> - Object with {id, name} or null if not found  

| Param | Type | Description |
| --- | --- | --- |
| paramName | <code>string</code> | The name of the parameter |

<a name="PropertyObserver"></a>

## PropertyObserver
PropertyObserver - A utility class for monitoring property changes on Live objects

This class implements the Observer pattern for Live object properties, automatically managing
LiveAPI lifecycle and providing a clean interface for monitoring property changes.

**Kind**: global class  
**Since**: 1.0.0  

* [PropertyObserver](#PropertyObserver)
    * [new PropertyObserver(pathOrId, propertyName, callback, [callbackData], [context])](#new_PropertyObserver_new)
    * [.id](#PropertyObserver+id) ⇒ <code>number</code>
    * [.path](#PropertyObserver+path) ⇒ <code>string</code>
    * [.value](#PropertyObserver+value) ⇒ <code>\*</code>
    * [.property](#PropertyObserver+property) ⇒ <code>string</code>
    * [._createCallbackWrapper()](#PropertyObserver+_createCallbackWrapper) ⇒ <code>function</code> ℗
    * [.pause()](#PropertyObserver+pause)
    * [.resume()](#PropertyObserver+resume)
    * [.destroy()](#PropertyObserver+destroy)

<a name="new_PropertyObserver_new"></a>

### new PropertyObserver(pathOrId, propertyName, callback, [callbackData], [context])
Tracks property changes on a Live object.
This class uses 'mode 0' of LiveAPI by default, which means it observes the property
of a specific object. The object can be specified by path or ID.

**Throws**:

- <code>M4LLibError</code> If pathOrId is invalid, propertyName is invalid, or callback is not a function


| Param | Type | Default | Description |
| --- | --- | --- | --- |
| pathOrId | <code>string</code> \| <code>number</code> |  | The Live path or object ID to observe (e.g., 'live_set tracks 0' or 123) |
| propertyName | <code>string</code> |  | The name of the property to observe (e.g., 'value' for DeviceParameter) |
| callback | <code>function</code> |  | The function to call when the property changes |
| [callbackData] | <code>Object</code> | <code></code> | Data object passed to callback |
| [context] | <code>Object</code> | <code></code> | The context (this) to use when calling the callback |

**Example**  
```javascript
// Monitor a device parameter value
const paramObserver = new PropertyObserver(
    deviceParamId,
    'value',
    (liveApi, property, value, data) => {
        post('Parameter value changed:', value, '\n');
    }
);

// Monitor with context and callback data
const trackObserver = new PropertyObserver(
    'live_set tracks 0',
    'name',
    function(liveApi, property, value, callbackData) {
        post('Track name changed:', value, 'Custom data:', callbackData, '\n');
    },
    { customValue: 'myCustomValue' },
    this
);
```
<a name="PropertyObserver+id"></a>

### propertyObserver.id ⇒ <code>number</code>
Gets the current ID of the observed object

**Kind**: instance property of [<code>PropertyObserver</code>](#PropertyObserver)  
**Returns**: <code>number</code> - The current ID  
**Example**  
```javascript
const currentId = paramObserver.id;
post('Current object ID:', currentId, '\n');
```
<a name="PropertyObserver+path"></a>

### propertyObserver.path ⇒ <code>string</code>
Gets the current path of the observed object

**Kind**: instance property of [<code>PropertyObserver</code>](#PropertyObserver)  
**Returns**: <code>string</code> - The current path  
**Example**  
```javascript
const currentPath = paramObserver.path;
post('Current object path:', currentPath, '\n');
```
<a name="PropertyObserver+value"></a>

### propertyObserver.value ⇒ <code>\*</code>
Gets the current value of the observed property

**Kind**: instance property of [<code>PropertyObserver</code>](#PropertyObserver)  
**Returns**: <code>\*</code> - The current property value  
**Example**  
```javascript
const currentValue = paramObserver.value;
post('Current property value:', currentValue, '\n');
```
<a name="PropertyObserver+property"></a>

### propertyObserver.property ⇒ <code>string</code>
Gets the name of the observed property

**Kind**: instance property of [<code>PropertyObserver</code>](#PropertyObserver)  
**Returns**: <code>string</code> - The property name  
**Example**  
```javascript
const propName = paramObserver.property;
post('Observing property:', propName, '\n');
```
<a name="PropertyObserver+_createCallbackWrapper"></a>

### propertyObserver.\_createCallbackWrapper() ⇒ <code>function</code> ℗
Creates a wrapper function that calls the user's callback with proper error handling

**Kind**: instance method of [<code>PropertyObserver</code>](#PropertyObserver)  
**Returns**: <code>function</code> - The wrapped callback function  
**Access**: private  
<a name="PropertyObserver+pause"></a>

### propertyObserver.pause()
Temporarily pauses the observer

The observer will stop calling the callback by detaching the property observation.
If observeId is enabled, also sets mode to 0.
Use resume() to reactivate it.

**Kind**: instance method of [<code>PropertyObserver</code>](#PropertyObserver)  
**Example**  
```javascript
paramObserver.pause();
// ... do some work that shouldn't trigger callbacks ...
paramObserver.resume();
```
<a name="PropertyObserver+resume"></a>

### propertyObserver.resume()
Resumes a paused observer

The observer will resume calling the callback when the property changes.
If observeId is enabled, also sets mode to 1.

**Kind**: instance method of [<code>PropertyObserver</code>](#PropertyObserver)  
**Example**  
```javascript
paramObserver.resume();
```
<a name="PropertyObserver+destroy"></a>

### propertyObserver.destroy()
Destroys the observer and cleans up resources

This method should be called when the observer is no longer needed to prevent
memory leaks and ensure proper cleanup of LiveAPI resources.

**Kind**: instance method of [<code>PropertyObserver</code>](#PropertyObserver)  
**Example**  
```javascript
// Clean up when done
paramObserver.destroy();
```
<a name="M4LLib"></a>

## .M4LLib
**Kind**: static class  
**Since**: 1.0.0  

* [.M4LLib](#M4LLib)
            * [.conformId(id)](#M4LLib.conformId) ⇒ <code>number</code>
    * [.iterateIds(id_array, callback)](#M4LLib.iterateIds) ⇒ <code>Array</code>
    * [.withLiveAPI(pathOrId, operation, [context], [args], [methodName])](#M4LLib.withLiveAPI) ⇒ <code>\*</code>
    * [.defer(fn, [context], [args], [delay])](#M4LLib.defer)
    * [.conformPathOrId(pathOrId)](#M4LLib.conformPathOrId) ⇒ <code>string</code> \| <code>null</code>
    * [.getItemIndexFromPath(path, itemType)](#M4LLib.getItemIndexFromPath) ⇒ <code>number</code>
    * [.prefixId(numericId)](#M4LLib.prefixId) ⇒ <code>string</code>
    * [.validateId(id, methodName)](#M4LLib.validateId)
    * [.getObjectProperty(object, property)](#M4LLib.getObjectProperty) ⇒ <code>\*</code>
    * [.getObjectInfo(id)](#M4LLib.getObjectInfo) ⇒ <code>Object</code>
    * [.getChildren(id, childClass)](#M4LLib.getChildren) ⇒ <code>Array.&lt;number&gt;</code> \| <code>null</code>
    * [.getPropertiesForChildren(id, childClass, [childProperties])](#M4LLib.getPropertiesForChildren) ⇒ <code>Object</code> \| <code>null</code>
    * [.getPropertiesForObjects(idArray, [properties], [key])](#M4LLib.getPropertiesForObjects) ⇒ <code>Object</code> \| <code>null</code>
    * [.getDeviceParameterNames(deviceId)](#M4LLib.getDeviceParameterNames) ⇒ <code>Object</code> \| <code>null</code>
    * [.getDeviceParameters(deviceId)](#M4LLib.getDeviceParameters) ⇒ <code>Array.&lt;number&gt;</code> \| <code>null</code>
    * [.getDeviceParameterInfo(deviceId, [properties])](#M4LLib.getDeviceParameterInfo) ⇒ <code>Object</code> \| <code>null</code>
    * [.getThisDeviceId()](#M4LLib.getThisDeviceId) ⇒ <code>number</code> \| <code>null</code>
    * [.getThisTrackId()](#M4LLib.getThisTrackId) ⇒ <code>number</code> \| <code>null</code>
    * [.navigateToDevice()](#M4LLib.navigateToDevice) ⇒ <code>boolean</code>
    * [.dumpNotesToNextEmptyClipForTrack(trackId, notes)](#M4LLib.dumpNotesToNextEmptyClipForTrack) ⇒ <code>number</code> \| <code>null</code>
    * [.dumpNotesToEndOfSessionClipsForTrack(trackId, notes)](#M4LLib.dumpNotesToEndOfSessionClipsForTrack) ⇒ <code>number</code> \| <code>null</code>
    * [.createMidiClipAndAddNotes(clipSlotId, notes)](#M4LLib.createMidiClipAndAddNotes) ⇒ <code>number</code> \| <code>null</code>
    * [.calculateClipLengthFromNotes(notes)](#M4LLib.calculateClipLengthFromNotes) ⇒ <code>number</code>
    * [.addNotesToClip(clipId, notes)](#M4LLib.addNotesToClip) ⇒ <code>boolean</code>
    * [.createNewEmptyMidiClip(length, clipSlotId)](#M4LLib.createNewEmptyMidiClip) ⇒ <code>number</code> \| <code>null</code>
    * [.createNewEmptyClipSlotForTrack(trackId)](#M4LLib.createNewEmptyClipSlotForTrack) ⇒ <code>number</code> \| <code>null</code>
    * [.getNextEmptyClipSlotIdForTrack(trackId, [start_index])](#M4LLib.getNextEmptyClipSlotIdForTrack) ⇒ <code>number</code> \| <code>null</code>
    * [.createNewSceneAtBottom()](#M4LLib.createNewSceneAtBottom) ⇒ <code>number</code> \| <code>null</code>
    * [.getTrackPathFromPath(path)](#M4LLib.getTrackPathFromPath) ⇒ <code>string</code> \| <code>null</code>
    * [.getIdFromPath(path)](#M4LLib.getIdFromPath) ⇒ <code>number</code> \| <code>null</code>
    * [.getPathFromId(id)](#M4LLib.getPathFromId) ⇒ <code>string</code> \| <code>null</code>
    * [.getIdFromObject(object)](#M4LLib.getIdFromObject) ⇒ <code>number</code>
    * [.conformIdArray(id_array)](#M4LLib.conformIdArray) ⇒ <code>Array.&lt;number&gt;</code>
    * [.getLengthFromIdArray(id_array)](#M4LLib.getLengthFromIdArray) ⇒ <code>number</code>
    * [.getItemFromIdArray(id_array, index)](#M4LLib.getItemFromIdArray) ⇒ <code>number</code> \| <code>null</code>
    * [.validateObjectType(object, objectType, methodName)](#M4LLib.validateObjectType) ⇒ <code>boolean</code>
    * [.objToDict(obj, dict)](#M4LLib.objToDict) ⇒ <code>Dict</code>
    * [.dictToObj(dict)](#M4LLib.dictToObj) ⇒ <code>Object</code>

### M4LLib.conformId(id) ⇒ <code>number</code>
Parses and normalizes various ID formats to a consistent format

**Kind**: static method of [<code>M4LLib</code>](#M4LLib)  
**Returns**: <code>number</code> - The numeric ID  
**Throws**:

- <code>M4LLibError</code> If the id parameter is invalid, cannot be parsed, or the operation fails


| Param | Type | Description |
| --- | --- | --- |
| id | <code>string</code> \| <code>number</code> \| <code>Array</code> | The ID to parse (can be string, number, or array) |

**Example**  
```javascript
M4LLib.conformId("id 123");     // Returns: 123
M4LLib.conformId(123);          // Returns: 123
M4LLib.conformId(["id", 123]);  // Returns: 123
M4LLib.conformId([123]);        // Returns: 123
```
<a name="M4LLib.iterateIds"></a>

### M4LLib.iterateIds(id_array, callback) ⇒ <code>Array</code>
Iterates over an array of IDs

**Kind**: static method of [<code>M4LLib</code>](#M4LLib)  
**Returns**: <code>Array</code> - An array containing the results of calling the callback function for each ID  

| Param | Type | Description |
| --- | --- | --- |
| id_array | <code>Array</code> | The array of IDs to iterate over (can be in "id N" format or just numbers) |
| callback | <code>function</code> | The function to call for each ID |

**Example**  
```javascript
M4LLib.iterateIds([id, 1, id, 2, id, 3], (id) => {
    post('ID:', id, '\n');
});
```
<a name="M4LLib.withLiveAPI"></a>

### M4LLib.withLiveAPI(pathOrId, operation, [context], [args], [methodName]) ⇒ <code>\*</code>
Executes a function with a LiveAPI object and ensures proper cleanup.
This implements the RAII pattern for LiveAPI objects and works with any Live object type.

**Kind**: static method of [<code>M4LLib</code>](#M4LLib)  
**Returns**: <code>\*</code> - The return value of the operation function  
**Throws**:

- <code>M4LLibError</code> If the operation fails, LiveAPI creation fails, operation parameter is not a function, or the operation fails


| Param | Type | Default | Description |
| --- | --- | --- | --- |
| pathOrId | <code>string</code> \| <code>number</code> |  | The path or ID to create the LiveAPI object from. Numeric IDs are automatically converted to "id N" format for LiveAPI. |
| operation | <code>function</code> |  | The function to execute with the LiveAPI object |
| [context] | <code>Object</code> | <code></code> | The context (this) to use when executing the operation |
| [args] | <code>Array</code> | <code>[]</code> | Arguments to pass to the operation function |
| [methodName] | <code>string</code> | <code>&quot;&#x27;M4LLib.withLiveAPI&#x27;&quot;</code> | The name of the method for error handling |

**Example**  
```javascript
// Get a track property
const trackName = M4LLib.withLiveAPI(trackId, (track) => {
    return track.get('name');
});

// Set a device parameter
M4LLib.withLiveAPI(deviceId, (device) => {
    device.set('parameters 0', 0.5);
});

// Call a song method
M4LLib.withLiveAPI('live_set', (song) => {
    song.call('create_scene', -1);
});

// Work with application view
const viewInfo = M4LLib.withLiveAPI('live_app view', (view) => {
    return view.get('focused_view');
});

// Works with both numeric IDs and "id N" format
const trackName = M4LLib.withLiveAPI(123, (track) => {
    return track.get('name');
});

// With context and arguments
const result = M4LLib.withLiveAPI(trackId, function(track, value) {
    track.set('name', this.prefix + value);
}, { prefix: 'My_' }, [trackName]);
```
<a name="M4LLib.defer"></a>

### M4LLib.defer(fn, [context], [args], [delay])
Schedules a function to be executed with a delay using Max's Task system.
This is useful for avoiding Ableton Live's restrictions on triggering certain operations
in response to notifications.

**Kind**: static method of [<code>M4LLib</code>](#M4LLib)  
**Throws**:

- <code>M4LLibError</code> If the function parameter is not a function or the operation fails


| Param | Type | Default | Description |
| --- | --- | --- | --- |
| fn | <code>function</code> |  | The function to execute |
| [context] | <code>Object</code> | <code></code> | The context (this) to use when executing the function |
| [args] | <code>Array</code> | <code>[]</code> | Arguments to pass to the function |
| [delay] | <code>number</code> | <code>0</code> | Delay in milliseconds before execution (default: 0) |

**Example**  
```javascript
// Defer a function call with no delay
M4LLib.defer(() => {
    post("This runs in a lower priority thread\n");
});

// Defer with context and arguments
M4LLib.defer(myFunction, this, [arg1, arg2], 100);
```
<a name="M4LLib.conformPathOrId"></a>

### M4LLib.conformPathOrId(pathOrId) ⇒ <code>string</code> \| <code>null</code>
Validates and normalizes a path or ID

**Kind**: static method of [<code>M4LLib</code>](#M4LLib)  
**Returns**: <code>string</code> \| <code>null</code> - The validated and normalized path or ID, or null if the operation fails  

| Param | Type | Description |
| --- | --- | --- |
| pathOrId | <code>string</code> \| <code>number</code> | The path or ID to validate |

<a name="M4LLib.getItemIndexFromPath"></a>

### M4LLib.getItemIndexFromPath(path, itemType) ⇒ <code>number</code>
Gets the index of an item from a path

**Kind**: static method of [<code>M4LLib</code>](#M4LLib)  
**Returns**: <code>number</code> - The index of the item as a number  
**Throws**:

- <code>M4LLibError</code> If the item type is invalid or the operation fails


| Param | Type | Description |
| --- | --- | --- |
| path | <code>string</code> | The path to get the item index from |
| itemType | <code>string</code> | The type of item to get the index of |

**Example**  
```javascript
const itemIndex = M4LLib.getItemIndexFromPath("live_set tracks 0", "tracks");
// Returns: "0"
```
<a name="M4LLib.prefixId"></a>

### M4LLib.prefixId(numericId) ⇒ <code>string</code>
Adds the "id " prefix to a numeric ID

**Kind**: static method of [<code>M4LLib</code>](#M4LLib)  
**Returns**: <code>string</code> - The ID with "id " prefix  
**Throws**:

- <code>M4LLibError</code> If the numericId parameter is not a number or the operation fails


| Param | Type | Description |
| --- | --- | --- |
| numericId | <code>number</code> | The numeric ID to prefix |

**Example**  
```javascript
M4LLib.prefixId(123); // Returns: "id 123"
```
<a name="M4LLib.validateId"></a>

### M4LLib.validateId(id, methodName)
Validates that an ID is a number

**Kind**: static method of [<code>M4LLib</code>](#M4LLib)  
**Throws**:

- <code>M4LLibError</code> If the id parameter is invalid or the operation fails


| Param | Type | Description |
| --- | --- | --- |
| id | <code>string</code> \| <code>number</code> \| <code>Array</code> | The ID to validate |
| methodName | <code>string</code> | The name of the calling method for error context |

<a name="M4LLib.getObjectProperty"></a>

### M4LLib.getObjectProperty(object, property) ⇒ <code>\*</code>
Gets a property value from a LiveAPI object

**Kind**: static method of [<code>M4LLib</code>](#M4LLib)  
**Returns**: <code>\*</code> - The property value, or null if the property is not accessible  

| Param | Type | Description |
| --- | --- | --- |
| object | <code>Object</code> | The LiveAPI object to get the property from |
| property | <code>string</code> | The name of the property to get |

<a name="M4LLib.getObjectInfo"></a>

### M4LLib.getObjectInfo(id) ⇒ <code>Object</code>
Gets detailed information about a Live object

**Kind**: static method of [<code>M4LLib</code>](#M4LLib)  
**Returns**: <code>Object</code> - An object containing the parsed info string with properties and their types  

| Param | Type | Description |
| --- | --- | --- |
| id | <code>string</code> \| <code>number</code> | The ID of the object to get information for |

<a name="M4LLib.getChildren"></a>

### M4LLib.getChildren(id, childClass) ⇒ <code>Array.&lt;number&gt;</code> \| <code>null</code>
Gets the children of a specified class from a parent object

**Kind**: static method of [<code>M4LLib</code>](#M4LLib)  
**Returns**: <code>Array.&lt;number&gt;</code> \| <code>null</code> - An array of child IDs, or null if the operation fails  

| Param | Type | Description |
| --- | --- | --- |
| id | <code>string</code> \| <code>number</code> | The ID of the parent object to get children from |
| childClass | <code>string</code> | The class name of the children to retrieve (e.g., 'parameters', 'tracks') |

<a name="M4LLib.getPropertiesForChildren"></a>

### M4LLib.getPropertiesForChildren(id, childClass, [childProperties]) ⇒ <code>Object</code> \| <code>null</code>
Gets properties for all children of a specified class from a parent object

**Kind**: static method of [<code>M4LLib</code>](#M4LLib)  
**Returns**: <code>Object</code> \| <code>null</code> - An object where keys are child IDs and values are objects containing the requested properties, or null if the operation fails  
**Throws**:

- <code>M4LLibError</code> If the parent ID is invalid, child class is not valid for the parent, or the operation fails


| Param | Type | Default | Description |
| --- | --- | --- | --- |
| id | <code>string</code> \| <code>number</code> |  | The ID of the parent object to get children from |
| childClass | <code>string</code> |  | The class name of the children to retrieve (e.g., 'parameters', 'tracks') |
| [childProperties] | <code>Array.&lt;string&gt;</code> | <code></code> | Array of property names to retrieve for each child. If null, uses all valid properties |

**Example**  
```javascript
// Get all parameter properties for a device
const deviceParams = M4LLib.getPropertiesForChildren(deviceId, 'parameters');
// Returns: { "id 1": { name: "Volume", value: 0.5 }, "id 2": { name: "Pan", value: 0 } }
```
**Example**  
```javascript
// Get specific properties for track children
const trackInfo = M4LLib.getPropertiesForChildren(liveSetId, 'tracks', ['name', 'color']);
// Returns: { "id 1": { name: "Audio Track", color: 0 }, "id 2": { name: "MIDI Track", color: 1 } }
```
<a name="M4LLib.getPropertiesForObjects"></a>

### M4LLib.getPropertiesForObjects(idArray, [properties], [key]) ⇒ <code>Object</code> \| <code>null</code>
Gets properties for an array of object IDs

**Kind**: static method of [<code>M4LLib</code>](#M4LLib)  
**Returns**: <code>Object</code> \| <code>null</code> - An object where keys are object IDs and values are objects containing the requested properties, or null if the operation fails

Note: If you specify a key, make sure it is unique for each object in the idArray. Otherwise, the properties will be overwritten.  

| Param | Type | Default | Description |
| --- | --- | --- | --- |
| idArray | <code>Array.&lt;number&gt;</code> |  | Array of object IDs to get properties for |
| [properties] | <code>Array.&lt;string&gt;</code> | <code></code> | Array of property names to retrieve. If null, uses all valid properties |
| [key] | <code>string</code> | <code>&quot;&#x27;id&#x27;&quot;</code> | The key to use for the object IDs. |

<a name="M4LLib.getDeviceParameterNames"></a>

#