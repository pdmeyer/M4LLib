# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [0.0.3] - 2025-11-24

### Added
- Initial project structure and documentation
- Core M4LLib class with static methods
- Comprehensive documentation with examples
- ID handling utilities and validation methods
- MIDI clip management functions
- Track and device management utilities
- Task scheduling and deferral functionality
- **PropertyObserver class**: New observer for monitoring property changes on Live objects
- **BaseObserver class**: Base class providing shared functionality for observer classes
- **dumpNotesToEndOfSessionClipsForTrack()**: New method for dumping notes to the end of session clips for a track
- **createMidiClipAndAddNotes()**: New helper method for creating MIDI clips and adding notes
- **getIndexOfLastClipSlotWithClipForTrack()**: New helper method to find the index of the last clip slot with a clip
- **getClipSlotsForTrack()**: New helper method to get all clip slots for a track
- **getLengthFromIdArray()**: New utility method to get the number of objects in an array of Live Object IDs
- **getItemFromIdArray()**: New utility method to get an item from an array of Live Object IDs by index
- **validateObjectType()**: New validation utility to ensure an object is a LiveAPI object of a specific type
- **ParameterReference enhancements**: Added support for custom device paths via `devicePath` property and improved validation

### Changed
- **IdObserver refactored**: Now extends BaseObserver, uses `callbackData` object instead of `args` array
- **IdObserver constructor**: Now accepts `pathOrId` (string or number) instead of just `path` (string)
- **IdObserver methods**: `getId()` and `getPath()` converted to getters (`id` and `path` properties)
- **IdObserver active state**: `isActive()` method replaced with `active` getter property
- **getItemIndexFromPath()**: Now returns a number instead of a string
- **dumpNotesToNextEmptyClipForTrack()**: Refactored to use `createNewEmptyClipSlotForTrack()` helper method
- **createNewEmptyClipSlotForTrack()**: Simplified implementation using helper methods (`getPathFromId()`, `createNewSceneAtBottom()`, `getIdFromPath()`)
- **getNextEmptyClipSlotIdForTrack()**: Improved error handling with try-catch blocks
- **createNewEmptyMidiClip()**: Added object type validation using `validateObjectType()`
- **conformIdArray()**: Enhanced with comprehensive error handling and validation
- **getPropertiesForChildren()**: Added validation to ensure children exist before processing
- **getPropertiesForObjects()**: Added validation to ensure idArray is a non-empty array
- **getDeviceParameterNames()**: Added device ID validation
- **getDeviceParameterInfo()**: Added device ID validation and check to ensure device ID is not 0

### Deprecated
- N/A

### Removed
- N/A

### Fixed
- **getItemIndexFromPath()**: Fixed return type to return number instead of string for consistency

### Security
- N/A

## [0.0.2] - 2025-08-24

### Added
- HTML API reference

### Changed
- Reorganized project structure


### Deprecated
- N/A

### Removed

## [0.0.1] - 2025-08-23

### Added
- **Core Library**: Complete M4LLib class with static methods
- **ID Management**: Utilities for handling Live API IDs consistently
- **MIDI Operations**: Functions for creating and managing MIDI clips
- **Track Management**: Methods for working with Live tracks and clip slots
- **Device Navigation**: Utilities for focusing and selecting devices
- **Error Handling**: Comprehensive error checking and validation
- **Documentation**: Complete API reference and usage examples
- **Task Scheduling**: Defer function execution using Max's Task system

### Features
- `getThisDeviceId()` - Get current device ID
- `getThisTrackId()` - Get current track ID
- `dumpNoteToNextEmptyClipForTrack()` - Create clips with notes
- `createNewEmptyMidiClip()` - Create empty MIDI clips
- `addNotesToClip()` - Add notes to existing clips
- `getNextEmptyClipSlotIdForTrack()` - Find empty clip slots
- `navigateToDevice()` - Focus device view
- `conformId()` - Normalize ID formats
- `defer()` - Schedule delayed function execution

### Technical Details
- Consistent ID handling convention (numeric IDs)
- Comprehensive input validation
- Memory management with proper `freepeer()` calls
- JSDoc documentation for all methods
- Error handling with descriptive messages