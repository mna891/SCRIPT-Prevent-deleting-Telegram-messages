
console.log("[*] Starting ");

Java.perform(function() {
    console.log("[*] Inside Java.perform()...");

    try {
        const MessagesController = Java.use('org.telegram.messenger.MessagesController');
        MessagesController.processUpdateArray.overload('java.util.ArrayList', 'java.util.ArrayList', 'java.util.ArrayList', 'boolean', 'int').implementation = function(updates, users, chats, isPts, a5) {
            const updatesToRemove = [];
            for (const update of updates.toArray()) {
                if (update.$className.includes('TL_updateDelete')) {
                    console.log('[!] Intercepted a message delete request. Preventing it.');
                    updatesToRemove.push(update);
                }
            }
            if (updatesToRemove.length > 0) {
                for (const toRemove of updatesToRemove) {
                    updates.remove(toRemove);
                }
            }
            return this.processUpdateArray(updates, users, chats, isPts, a5);
        };
        console.log("[+] Hook for regular message deletion is active!");
    } catch (error) {
        console.error("[-] Failed to hook processUpdateArray:", error.stack);
    }


    try {

        const SecretMediaViewer = Java.use('org.telegram.ui.SecretMediaViewer');

        SecretMediaViewer.closePhoto.overload('boolean', 'boolean').implementation = function(animated, fromDelete) {
            
            if (fromDelete) {
                console.log('[!!!] Intercepted a self-destructing media deletion!');
                console.log('[!!!] Forcing the photo to close WITHOUT deleting.');
                
                return this.closePhoto(animated, false);
            }

            return this.closePhoto(animated, fromDelete);
        };
        console.log("[+] Hook for self-destructing media is active!");

    } catch (error) {
        console.error("[-] Failed to hook SecretMediaViewer.closePhoto:", error.stack);
    }
});
