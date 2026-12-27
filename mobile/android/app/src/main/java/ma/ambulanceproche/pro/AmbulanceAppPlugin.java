package ma.ambulanceproche.pro;

import android.content.Context;
import com.getcapacitor.JSObject;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;

/**
 * Dit au site si les notifications push peuvent être activées.
 * Sans google-services.json (Firebase), PushNotifications.register() ferme l'application sur Android :
 * le site ne l'appelle donc que si Firebase est configuré dans cette version de l'application.
 */
@CapacitorPlugin(name = "AmbulanceApp")
public class AmbulanceAppPlugin extends Plugin {

    @PluginMethod
    public void pushStatus(PluginCall call) {
        Context ctx = getContext();
        int id = ctx.getResources().getIdentifier("google_app_id", "string", ctx.getPackageName());
        JSObject res = new JSObject();
        res.put("ready", id != 0);
        call.resolve(res);
    }
}
