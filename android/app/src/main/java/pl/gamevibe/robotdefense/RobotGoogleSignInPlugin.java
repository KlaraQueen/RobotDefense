package pl.gamevibe.robotdefense;

import android.app.Activity;
import androidx.credentials.Credential;
import androidx.credentials.CredentialManager;
import androidx.credentials.CredentialManagerCallback;
import androidx.credentials.CustomCredential;
import androidx.credentials.GetCredentialRequest;
import androidx.credentials.GetCredentialResponse;
import androidx.credentials.exceptions.GetCredentialCancellationException;
import androidx.credentials.exceptions.GetCredentialException;
import com.getcapacitor.JSObject;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;
import com.google.android.libraries.identity.googleid.GetSignInWithGoogleOption;
import com.google.android.libraries.identity.googleid.GoogleIdTokenCredential;

@CapacitorPlugin(name = "RobotGoogleSignIn")
public class RobotGoogleSignInPlugin extends Plugin {
    @PluginMethod
    public void signIn(PluginCall call) {
        Activity activity = getActivity();

        activity.runOnUiThread(() -> {
            String clientId = activity.getString(R.string.default_web_client_id);

            GetSignInWithGoogleOption option =
                new GetSignInWithGoogleOption.Builder(clientId).build();

            GetCredentialRequest request = new GetCredentialRequest.Builder()
                .addCredentialOption(option)
                .build();

            CredentialManager.create(activity).getCredentialAsync(
                activity,
                request,
                null,
                activity.getMainExecutor(),
                new CredentialManagerCallback<GetCredentialResponse, GetCredentialException>() {
                    @Override
                    public void onResult(GetCredentialResponse response) {
                        resolveCredential(call, response.getCredential());
                    }

                    @Override
                    public void onError(GetCredentialException error) {
                        if (error instanceof GetCredentialCancellationException) {
                            call.reject("Google sign-in cancelled", "SIGN_IN_CANCELLED");
                            return;
                        }

                        call.reject("Google sign-in failed", error.getType(), error);
                    }
                }
            );
        });
    }

    private void resolveCredential(PluginCall call, Credential credential) {
        if (!(credential instanceof CustomCredential)
            || !GoogleIdTokenCredential.TYPE_GOOGLE_ID_TOKEN_CREDENTIAL.equals(
                credential.getType()
            )) {
            call.reject("Unexpected credential type", "INVALID_CREDENTIAL");
            return;
        }

        try {
            GoogleIdTokenCredential googleCredential =
                GoogleIdTokenCredential.createFrom(credential.getData());

            JSObject result = new JSObject();
            result.put("idToken", googleCredential.getIdToken());
            call.resolve(result);
        } catch (Exception error) {
            call.reject("Could not read the Google credential", "INVALID_CREDENTIAL", error);
        }
    }
}