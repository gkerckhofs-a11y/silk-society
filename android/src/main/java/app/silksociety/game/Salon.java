package app.silksociety.game;

import android.app.*;
import android.content.pm.PackageManager;
import android.content.*;
import android.graphics.Color;
import android.net.Uri;
import android.os.*;
import android.view.*;
import android.webkit.*;
import android.widget.*;
import java.io.*;
import java.nio.charset.StandardCharsets;

public final class Salon extends Activity {
    private static final String SITE="https://silk-society.web.app";
    private WebView web;
    private TestStore store;
    private String export;
    private int requestedHour;
    private boolean french;

    @Override public void onCreate(Bundle b) {
        super.onCreate(b);
        FrameLayout root=new FrameLayout(this);
        root.setBackgroundColor(Color.rgb(23,15,25));
        if(Build.VERSION.SDK_INT>=30){
            getWindow().setDecorFitsSystemWindows(false);
            root.setOnApplyWindowInsetsListener((v,i)->{
                android.graphics.Insets a=i.getInsets(WindowInsets.Type.systemBars()|WindowInsets.Type.displayCutout()|WindowInsets.Type.ime());
                v.setPadding(a.left,a.top,a.right,a.bottom);
                return WindowInsets.CONSUMED;
            });
        }
        web=new WebView(this);
        root.addView(web,new FrameLayout.LayoutParams(-1,-1));
        setContentView(root);
        web.setBackgroundColor(Color.rgb(23,15,25));
        WebSettings settings=web.getSettings();
        settings.setAllowFileAccess(false);
        settings.setAllowContentAccess(false);
        settings.setMixedContentMode(WebSettings.MIXED_CONTENT_NEVER_ALLOW);
        settings.setJavaScriptEnabled(true);
        settings.setDomStorageEnabled(true);
        settings.setGeolocationEnabled(false);
        settings.setSupportMultipleWindows(false);
        settings.setBuiltInZoomControls(true);
        settings.setDisplayZoomControls(false);
        web.setWebViewClient(new WebViewClient(){
            @Override public boolean shouldOverrideUrlLoading(WebView v,WebResourceRequest r){
                Uri u=r.getUrl();
                if(r.hasGesture() && ("https".equals(u.getScheme()) || "mailto".equals(u.getScheme()) || "tel".equals(u.getScheme()))){
                    try{startActivity(new Intent(Intent.ACTION_VIEW,u).addCategory(Intent.CATEGORY_BROWSABLE));}
                    catch(ActivityNotFoundException e){message(R.string.failed);}
                }
                return true;
            }
            @Override public WebResourceResponse shouldInterceptRequest(WebView v,WebResourceRequest r){
                Uri u=r.getUrl();
                String path=u.getEncodedPath();
                boolean local="https".equals(u.getScheme()) && "silk-society.web.app".equals(u.getEncodedAuthority());
                if(local && "GET".equals(r.getMethod())){
                    if(!r.isForMainFrame() && path!=null && path.startsWith("/editions/") && u.getQuery()==null){
                        try {
                            byte[] bytes=Source44.read(path.substring("/editions/".length()));
                            return new WebResourceResponse("application/octet-stream",null,200,"OK",
                                java.util.Collections.singletonMap("Cache-Control","no-store"),new ByteArrayInputStream(bytes));
                        } catch(IOException e) {
                            return new WebResourceResponse("text/plain","UTF-8",503,"Offline",null,new ByteArrayInputStream(new byte[0]));
                        }
                    }
                    if(!r.isForMainFrame() && "/__/firebase/init.json".equals(path))return null;
                    if(path!=null && (r.isForMainFrame()?"/index.html".equals(path):
                        path.matches("/(assets/|vendor/)?[a-zA-Z0-9_.-]+[.](js|css|webp|woff)"))){
                        String type=switch(path.substring(path.lastIndexOf('.')+1)){
                            case "js" -> "application/javascript";
                            case "css" -> "text/css";
                            case "webp" -> "image/webp";
                            case "woff" -> "font/woff";
                            default -> "text/html";
                        };
                        try{return new WebResourceResponse(type,type.startsWith("text")||type.endsWith("javascript")?"UTF-8":null,getAssets().open(path.substring(1)));}
                        catch(IOException ignored){}
                    }
                }
                if(!r.isForMainFrame() && "https".equals(u.getScheme()) && u.getHost()!=null &&
                    (u.getHost().endsWith(".googleapis.com") || ("europe-west1-silk-society.cloudfunctions.net".equals(u.getEncodedAuthority()) && "/court81".equals(path)) || (BuildConfig.LICENSE_LAB &&
                     "europe-west1-silk-society.cloudfunctions.net".equals(u.getHost()) && "/wallet43".equals(path))))return null;
                return new WebResourceResponse("text/plain","UTF-8",403,"Forbidden",null,new ByteArrayInputStream(new byte[0]));
            }
        });
        if(BuildConfig.LICENSE_LAB)store=new TestStore(this);
        web.addJavascriptInterface(new Device(),"SilkDevice");
        if(Build.VERSION.SDK_INT>=33)getOnBackInvokedDispatcher().registerOnBackInvokedCallback(0,this::back);
        web.loadUrl(SITE+"/index.html");
    }
    void evaluate(String js){runOnUiThread(()->{if(web!=null)web.evaluateJavascript(js,null);});}
    void message(int id){runOnUiThread(()->Toast.makeText(this,id,Toast.LENGTH_LONG).show());}
    private void back(){
        web.evaluateJavascript("window.Mobile43 && Mobile43.backPress()",used->{
            if(!"true".equals(used))moveTaskToBack(true);
        });
    }
    // API 26–32 only. On 33+ onCreate registers the platform back callback.
    @android.annotation.SuppressLint("GestureBackNavigation")
    @Override public void onBackPressed(){if(Build.VERSION.SDK_INT<33)back();}
    @Override protected void onDestroy(){
        if(store!=null)store.close();
        web.removeJavascriptInterface("SilkDevice");
        ((ViewGroup)web.getParent()).removeView(web);
        web.destroy();web=null;export=null;
        super.onDestroy();
    }
    public final class Device {
        @JavascriptInterface public boolean laboratory(){return BuildConfig.LICENSE_LAB;}
        @JavascriptInterface public void recover(String id){runOnUiThread(()->{if(store!=null)store.request(id,null);});}
        @JavascriptInterface public void order(String id,String sku){runOnUiThread(()->{if(store!=null)store.request(id,sku);});}
        @JavascriptInterface public void reminders(String language){
            runOnUiThread(()->chooseHour("fr".equals(language)));
        }
        @JavascriptInterface public void exportCopy(String json){
            if(json==null||json.length()>2000000)return;
            runOnUiThread(()->{
                if(export!=null)return;
                export=json;
                try{startActivityForResult(new Intent(Intent.ACTION_CREATE_DOCUMENT).addCategory(Intent.CATEGORY_OPENABLE)
                    .setType("application/json").putExtra(Intent.EXTRA_TITLE,"Silk-Society.json"),43);}
                catch(ActivityNotFoundException e){export=null;message(R.string.failed);}
            });
        }
    }
    @Override protected void onActivityResult(int request,int result,Intent intent){
        super.onActivityResult(request,result,intent);
        if(request!=43)return;
        String copy=export;export=null;
        if(result!=RESULT_OK||intent==null||intent.getData()==null)return;
        if(copy==null||!"content".equals(intent.getData().getScheme())){message(R.string.failed);return;}
        new Thread(()->{
            try(OutputStream out=getContentResolver().openOutputStream(intent.getData(),"wt")){
                if(out==null)throw new IOException();
                out.write(copy.getBytes(StandardCharsets.UTF_8));
            }catch(Exception e){message(R.string.failed);return;}
            message(R.string.saved);
        }).start();
    }
    private void chooseHour(boolean fr){
        french=fr;
        int hour=getSharedPreferences("read",0).getInt("hour",0);
        String[] times={fr?"Aucun rappel":"Off","18:00","20:00","22:00"};
        new AlertDialog.Builder(this).setTitle(fr?"Invitation discrète chaque jour vers…":"Daily reading reminder around…")
            .setSingleChoiceItems(times,hour==0?0:(hour-16)/2,(d,i)->{
                d.dismiss();
                requestedHour=i==0?0:16+2*i;
                if(i>0&&Build.VERSION.SDK_INT>=33&&checkSelfPermission(android.Manifest.permission.POST_NOTIFICATIONS)!=PackageManager.PERMISSION_GRANTED)
                    requestPermissions(new String[]{android.Manifest.permission.POST_NOTIFICATIONS},44);
                else saveHour();
            }).setNegativeButton(android.R.string.cancel,null).show();
    }
    @Override public void onRequestPermissionsResult(int code,String[] p,int[] result){
        super.onRequestPermissionsResult(code,p,result);
        if(code==44){
            if(result.length==1&&result[0]==PackageManager.PERMISSION_GRANTED)saveHour();
            else message(R.string.blocked);
        }
    }
    private void saveHour(){
        if(requestedHour>0&&!getSystemService(NotificationManager.class).areNotificationsEnabled()){message(R.string.blocked);return;}
        getSharedPreferences("read",0).edit().putInt("hour",requestedHour).putBoolean("fr",french).apply();
        Invitation.schedule(this);
    }
    @Override protected void onResume(){super.onResume();Invitation.schedule(this);}
}
