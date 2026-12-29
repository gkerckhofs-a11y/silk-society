package app.silksociety.game;

import android.app.AlertDialog;
import com.android.billingclient.api.*;
import org.json.JSONObject;
import java.util.*;

final class TestStore {
    private final Salon host;
    private final BillingClient client;
    private String account;
    private boolean connecting;
    TestStore(Salon activity){
        host=activity;
        client=BillingClient.newBuilder(host).setListener(this::receive)
            .enablePendingPurchases(PendingPurchasesParams.newBuilder().enableOneTimeProducts().build())
            .enableAutoServiceReconnection().build();
    }
    void close(){account=null;client.endConnection();}
    private boolean ok(BillingResult result){
        if(result.getResponseCode()==BillingClient.BillingResponseCode.OK)return true;
        if(result.getResponseCode()!=BillingClient.BillingResponseCode.USER_CANCELED)host.message(R.string.failed);
        return false;
    }
    void request(String id,String sku){
        if(host.isDestroyed()||id==null||!id.matches("[0-9a-f-]{36}"))return;
        if(sku!=null&&!sku.matches("pearls[.](40|130|250|550|1200|3500)"))return;
        account=id;
        if(client.isReady()){run(id,sku);return;}
        if(connecting)return;
        connecting=true;
        client.startConnection(new BillingClientStateListener(){
            public void onBillingSetupFinished(BillingResult result){
                connecting=false;
                if(ok(result)&&id.equals(account))run(id,sku);
            }
            public void onBillingServiceDisconnected(){connecting=false;}
        });
    }
    private void run(String id,String sku){
        if(sku==null){
            client.queryPurchasesAsync(QueryPurchasesParams.newBuilder().setProductType(BillingClient.ProductType.INAPP).build(),this::receive);
            return;
        }
        var product=QueryProductDetailsParams.Product.newBuilder().setProductType(BillingClient.ProductType.INAPP).setProductId(sku).build();
        var query=QueryProductDetailsParams.newBuilder().setProductList(Collections.singletonList(product)).build();
        client.queryProductDetailsAsync(query,(result,details)->host.runOnUiThread(()->{
            if(!ok(result)||!id.equals(account)||host.isDestroyed())return;
            if(details.getProductDetailsList().size()!=1){host.message(R.string.failed);return;}
            var item=details.getProductDetailsList().get(0);
            var offer=item.getOneTimePurchaseOfferDetails();
            if(!sku.equals(item.getProductId())||offer==null){host.message(R.string.failed);return;}
            var builder=BillingFlowParams.ProductDetailsParams.newBuilder().setProductDetails(item);
            if(offer.getOfferToken()!=null&&!offer.getOfferToken().isEmpty())builder.setOfferToken(offer.getOfferToken());
            var flow=BillingFlowParams.newBuilder().setObfuscatedAccountId(id)
                .setProductDetailsParamsList(Collections.singletonList(builder.build())).build();
            new AlertDialog.Builder(host).setTitle(item.getName()+" · "+offer.getFormattedPrice())
                .setMessage("Compte testeur uniquement. Annulez si Google affiche un moyen de paiement réel.\n\nLicense testers only. Cancel if Google shows a real payment method.")
                .setNegativeButton(android.R.string.cancel,null)
                .setPositiveButton("Google Play",(d,i)->{if(id.equals(account))ok(client.launchBillingFlow(host,flow));}).show();
        }));
    }
    private void receive(BillingResult result,List<Purchase> list){
        if(!ok(result)||list==null)return;
        for(var p:list){
            var identifiers=p.getAccountIdentifiers();
            if(p.getPurchaseState()!=Purchase.PurchaseState.PURCHASED||p.getProducts().size()!=1||identifiers==null)continue;
            String id=identifiers.getObfuscatedAccountId();
            if(id==null||!id.equals(account))continue;
            host.evaluate("Mobile43.receipt("+JSONObject.quote(id)+","+JSONObject.quote(p.getProducts().get(0))+","+JSONObject.quote(p.getPurchaseToken())+")");
        }
    }
}
