---
layout: page-full
---

## Responsive lazyloading images
<pre class="html">
    &lt;picture&gt;
        &lt;source srcset="data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw== 430w" data-srcset="/assets/images/mobile-image.jpg 430w" sizes="(max-width: 700px) 100vw"  media="(max-width: 700px)" /&gt;
        &lt;source srcset="data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw== 1279w" data-srcset="/assets/images/tablet-image.jpg 1279w" sizes="(max-width: 1279px) 100vw"  media="(max-width: 1279px)" /&gt;
        &lt;source srcset="data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw== 1920w" sizes="(max-width: 1920px) 100vw" data-srcset="/assets/images/main-image.jpg 1920w" /&gt;
    &lt;img
            src="data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw=="
            data-src="/assets/images/main-image.jpg"
            class="lazyload"
            alt="" /&gt;
    &lt;/picture&gt;
</pre>
<br /><br />
<h2>Lazyloading with No mobile options</h2>

<pre class="html">
    &lt;img class="lazyload" src="data:image/gif;base64,R0lGODlhAQABAIAAAAUEBAAAACwAAAAAAQABAAACAkQBADs=" data-src="/assets/images/image-here.webp" alt="" /&gt;
</pre>
<br>
<p><b>** If the lazyloading is causing a black shape to show before the image loads in, try using "data:image/svg+xml;charset=utf-8,%3Csvg+xmlns='http://www.w3.org/2000/svg'+viewBox='0+0+1+1'%3E%3C/svg%3E" for the src.</b></p>
<br /><br />
<h2>Inputting mobile and/or webp backup option, with no lazloading</h2>

<pre class="html">
    &lt;picture&gt;
        &lt;source media="(min-width: 850px)" srcset="/assets/images/image-mobile.webp"&gt;
        &lt;source media="(max-width: 850px)" srcset="/assets/images/image-mobile.jpg"&gt;
        &lt;img src="/assets/images/image.jpg" alt=""&gt;
    &lt;/picture&gt;
</pre>

<style>
  pre.html {
    background-color: #e9f5db;
    padding: 2vw;
    border-radius: 20px;
    overflow:scroll;
  }

  pre.script {
    background-color: #cfe1b9;
    padding: 2vw;
    border-radius: 20px;
    overflow:scroll;
  }

  pre.css {
    background-color: #b5c99a;
    padding: 2vw;
    border-radius: 20px;
    overflow:scroll;
  }
</style>
