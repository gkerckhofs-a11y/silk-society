package app.silksociety.game;

import javax.net.ssl.HttpsURLConnection;
import java.net.URL;
import java.io.*;

// Only declarative, public files. No Firebase headers, user arguments or redirects.
final class Source44 {
    static final String PREFIX="https://raw.githubusercontent.com/gkerckhofs-a11y/silk-society/main/editions/v1/";
    static byte[] read(String file) throws IOException {
        if(!file.matches("index[.]json|[a-f0-9]{64}[.](webp|json)"))throw new IOException();
        int max=file.endsWith(".webp")?2097152:524288;
        HttpsURLConnection c=(HttpsURLConnection)new URL(PREFIX+file).openConnection();
        c.setInstanceFollowRedirects(false);
        c.setUseCaches(false);
        c.setConnectTimeout(6000);
        c.setReadTimeout(10000);
        c.setRequestProperty("User-Agent","SilkSociety-Catalog/1");
        c.setRequestProperty("Accept-Encoding","identity");
        try {
            if(c.getResponseCode()!=200 || c.getContentLengthLong()>max)throw new IOException();
            try(InputStream input=c.getInputStream();ByteArrayOutputStream out=new ByteArrayOutputStream()){
                byte[] block=new byte[16384];
                int n;
                while((n=input.read(block))!=-1) {
                    if(out.size()+n>max)throw new IOException();
                    out.write(block,0,n);
                }
                return out.toByteArray();
            }
        }finally{c.disconnect();}
    }
}
