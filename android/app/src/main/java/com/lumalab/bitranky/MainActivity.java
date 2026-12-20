package com.lumalab.bitranky;

import android.os.Bundle;
import androidx.activity.EdgeToEdge;
import androidx.core.splashscreen.SplashScreen;
import com.getcapacitor.BridgeActivity;

public class MainActivity extends BridgeActivity {

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        SplashScreen.installSplashScreen(this);
        super.onCreate(savedInstanceState);
        EdgeToEdge.enable(this);
        // Giao diện game dàn theo cỡ chữ cố định: không phóng chữ theo "Cỡ chữ" hệ thống (vivo, Samsung để to sẽ tràn màn)
        try { getBridge().getWebView().getSettings().setTextZoom(100); } catch (Exception e) { }
    }
}
