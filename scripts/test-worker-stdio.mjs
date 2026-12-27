// On POSIX, Node sends worker results through an asynchronous stdout pipe.
// --test-force-exit can drop queued writes, including the last failure.
// The pipe handle is internal, so the parent also checks for missing summaries.
if (process.platform !== 'win32') process.stdout._handle?.setBlocking?.(true);
