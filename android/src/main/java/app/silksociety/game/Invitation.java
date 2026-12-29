package app.silksociety.game;

import android.app.*;
import android.content.*;
import java.util.Calendar;

public final class Invitation extends BroadcastReceiver {
    static void schedule(Context c){
        int hour=c.getSharedPreferences("read",0).getInt("hour",0);
        AlarmManager alarms=c.getSystemService(AlarmManager.class);
        PendingIntent alarm=PendingIntent.getBroadcast(c,43,new Intent(c,Invitation.class),PendingIntent.FLAG_IMMUTABLE);
        alarms.cancel(alarm);
        if(hour==0){c.getSystemService(NotificationManager.class).cancel(43);return;}
        Calendar next=Calendar.getInstance();
        next.set(Calendar.HOUR_OF_DAY,hour);next.set(Calendar.MINUTE,0);
        next.set(Calendar.SECOND,0);next.set(Calendar.MILLISECOND,0);
        if(next.getTimeInMillis()<=System.currentTimeMillis())next.add(Calendar.DATE,1);
        alarms.setAndAllowWhileIdle(AlarmManager.RTC_WAKEUP,next.getTimeInMillis(),alarm);
    }
    @Override public void onReceive(Context c,Intent ignored){
        var prefs=c.getSharedPreferences("read",0);
        if(prefs.getInt("hour",0)==0)return;
        NotificationManager nm=c.getSystemService(NotificationManager.class);
        if(!nm.areNotificationsEnabled())return;
        nm.createNotificationChannel(new NotificationChannel("letters",c.getString(R.string.channel),NotificationManager.IMPORTANCE_LOW));
        String text=prefs.getBoolean("fr",false)?"La suite de votre aventure vous attend.":"Your next chapter awaits.";
        var open=PendingIntent.getActivity(c,43,new Intent(c,Salon.class).addFlags(Intent.FLAG_ACTIVITY_CLEAR_TOP),PendingIntent.FLAG_IMMUTABLE);
        nm.notify(43,new Notification.Builder(c,"letters").setSmallIcon(R.drawable.letter)
            .setContentTitle("Silk Society").setContentText(text).setVisibility(Notification.VISIBILITY_SECRET)
            .setContentIntent(open).setAutoCancel(true).build());
        schedule(c);
    }
}
