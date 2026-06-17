---
layout: page-full
---

# For Designed RSS Feed
 
## Layout File /\_layouts/rss.html 
 
** Update the FIRM NAME

** Update the FIRM URL
 
<pre class="html">
<code>
    {% raw %}
    &lt;?xml version="1.0" encoding="UTF-8"?&gt;
    &lt;?xml-stylesheet type="text/xsl" href="/assets/atom.xsl"?&gt;
    &lt;feed
            xmlns="http://www.w3.org/2005/Atom"
            xmlns:wwe="http://release.wwe.com/atom/1.0"
            xmlns:thr="http://purl.org/syndication/thread/1.0"
            xmlns:taxo="http://purl.org/rss/1.0/modules/taxonomy/"
            xml:lang="en-US"
        &gt;
        &lt;title type="text"&gt;FIRM NAME HERE&lt;/title&gt;
        &lt;subtitle type="text"&gt;FIRM TAGLINE HERE&lt;/subtitle&gt;

        &lt;updated&gt;{{ site.date }}&lt;/updated&gt;

        &lt;link rel="alternate" type="text/html" href="FIRM URL" /&gt;
        &lt;link rel="stylesheet" type="text/css" href="/assets/atom.css" /&gt;
        &lt;id&gt;FIRM URL/feed/atom/&lt;/id&gt;
            {% assign reversedposts = site.blogposts | reverse | remove_future %}
            {% for post in reversedposts limit: 5 %}
            &lt;entry&gt;
                &lt;author&gt;&lt;name&gt;On Behalf of FIRM NAME HERE&lt;/name&gt;&lt;/author&gt;
                &lt;title type="html"&gt;&lt;![CDATA[{{ post.title }}]]&gt;&lt;/title&gt;
                &lt;link rel="alternate" type="text/html" href="{{site.url}}{{post.url}}" /&gt;
                &lt;updated&gt;{{post.date}}&lt;/updated&gt;
                &lt;published&gt;{{post.date}}&lt;/published&gt;
                &lt;taxo:topics&gt;&lt;![CDATA[-]]&gt;&lt;/taxo:topics&gt;
                &lt;summary type="html"&gt;&lt;![CDATA[{{post.description}}]]&gt;&lt;/summary&gt;
                &lt;content type="html" xml:base="{{site.url}}{{post.url}}"&gt;&lt;![CDATA[{{post.content}}]]&gt;&lt;/content&gt;
            &lt;/entry&gt;
            {% endfor %}
    &lt;/feed&gt;
    {% endraw %}
</code>
</pre>

<br>
<br>


## md file for permalink /rss.md
 
this is needed just to set the permalink 

```
---
layout: rss
permalink: /feed/atom/index.xml
---
``` 

<br>
<br>

## HTACCESS for index.xml files

add the directory index line at the top of the htaccess so it'll use the default index.html and index.xml

```
DirectoryIndex index.html index.xml
``` 

<br>
<br>
 
## CSS for designs feed /assets/atom.css
 
```
/*! normalize.css v2.1.0 | MIT License | git.io/normalize */

/* ==========================================================================
   HTML5 display definitions
   ========================================================================== */

/**
 * Correct `block` display not defined in IE 8/9.
 */

article,
aside,
details,
figcaption,
figure,
footer,
header,
hgroup,
main,
nav,
section,
summary {
    display: block;
}

/**
 * Correct `inline-block` display not defined in IE 8/9.
 */

audio,
canvas,
video {
    display: inline-block;
}

/**
 * Prevent modern browsers from displaying `audio` without controls.
 * Remove excess height in iOS 5 devices.
 */

audio:not([controls]) {
    display: none;
    height: 0;
}

/**
 * Address styling not present in IE 8/9.
 */

[hidden] {
    display: none;
}

/* ==========================================================================
   Base
   ========================================================================== */

/**
 * 1. Set default font family to sans-serif.
 * 2. Prevent iOS text size adjust after orientation change, without disabling
 *    user zoom.
 */

html {
    font-family: sans-serif; /* 1 */
    -webkit-text-size-adjust: 100%; /* 2 */
    -ms-text-size-adjust: 100%; /* 2 */
}

/**
 * Remove default margin.
 */

body {
    margin: 0;
}

/* ==========================================================================
   Links
   ========================================================================== */

/**
 * Address `outline` inconsistency between Chrome and other browsers.
 */

a:focus {
    outline: thin dotted;
}

/**
 * Improve readability when focused and also mouse hovered in all browsers.
 */

a:active,
a:hover {
    outline: 0;
}

/* ==========================================================================
   Typography
   ========================================================================== */

/**
 * Address variable `h1` font-size and margin within `section` and `article`
 * contexts in Firefox 4+, Safari 5, and Chrome.
 */

h1 {
    font-size: 2em;
    margin: 0.67em 0;
}

/**
 * Address styling not present in IE 8/9, Safari 5, and Chrome.
 */

abbr[title] {
    border-bottom: 1px dotted;
}

/**
 * Address style set to `bolder` in Firefox 4+, Safari 5, and Chrome.
 */

b,
strong {
    font-weight: bold;
}

/**
 * Address styling not present in Safari 5 and Chrome.
 */

dfn {
    font-style: italic;
}

/**
 * Address differences between Firefox and other browsers.
 */

hr {
    -moz-box-sizing: content-box;
    box-sizing: content-box;
    height: 0;
}

/**
 * Address styling not present in IE 8/9.
 */

mark {
    background: #ff0;
    color: #000;
}

/**
 * Correct font family set oddly in Safari 5 and Chrome.
 */

code,
kbd,
pre,
samp {
    font-family: monospace, serif;
    font-size: 1em;
}

/**
 * Improve readability of pre-formatted text in all browsers.
 */

pre {
    white-space: pre-wrap;
}

/**
 * Set consistent quote types.
 */

q {
    quotes: "\201C" "\201D" "\2018" "\2019";
}

/**
 * Address inconsistent and variable font size in all browsers.
 */

small {
    font-size: 80%;
}

/**
 * Prevent `sub` and `sup` affecting `line-height` in all browsers.
 */

sub,
sup {
    font-size: 75%;
    line-height: 0;
    position: relative;
    vertical-align: baseline;
}

sup {
    top: -0.5em;
}

sub {
    bottom: -0.25em;
}

/* ==========================================================================
   Embedded content
   ========================================================================== */

/**
 * Remove border when inside `a` element in IE 8/9.
 */

img {
    border: 0;
}

/**
 * Correct overflow displayed oddly in IE 9.
 */

svg:not(:root) {
    overflow: hidden;
}

/* ==========================================================================
   Figures
   ========================================================================== */

/**
 * Address margin not present in IE 8/9 and Safari 5.
 */

figure {
    margin: 0;
}

/* ==========================================================================
   Forms
   ========================================================================== */

/**
 * Define consistent border, margin, and padding.
 */

fieldset {
    border: 1px solid #c0c0c0;
    margin: 0 2px;
    padding: 0.35em 0.625em 0.75em;
}

/**
 * 1. Correct `color` not being inherited in IE 8/9.
 * 2. Remove padding so people aren't caught out if they zero out fieldsets.
 */

legend {
    border: 0; /* 1 */
    padding: 0; /* 2 */
}

/**
 * 1. Correct font family not being inherited in all browsers.
 * 2. Correct font size not being inherited in all browsers.
 * 3. Address margins set differently in Firefox 4+, Safari 5, and Chrome.
 */

button,
input,
select,
textarea {
    font-family: inherit; /* 1 */
    font-size: 100%; /* 2 */
    margin: 0; /* 3 */
}

/**
 * Address Firefox 4+ setting `line-height` on `input` using `!important` in
 * the UA stylesheet.
 */

button,
input {
    line-height: normal;
}

/**
 * Address inconsistent `text-transform` inheritance for `button` and `select`.
 * All other form control elements do not inherit `text-transform` values.
 * Correct `button` style inheritance in Chrome, Safari 5+, and IE 8+.
 * Correct `select` style inheritance in Firefox 4+ and Opera.
 */

button,
select {
    text-transform: none;
}

/**
 * 1. Avoid the WebKit bug in Android 4.0.* where (2) destroys native `audio`
 *    and `video` controls.
 * 2. Correct inability to style clickable `input` types in iOS.
 * 3. Improve usability and consistency of cursor style between image-type
 *    `input` and others.
 */

button,
html input[type="button"], /* 1 */
input[type="reset"],
input[type="submit"] {
    -webkit-appearance: button; /* 2 */
    cursor: pointer; /* 3 */
}

/**
 * Re-set default cursor for disabled elements.
 */

button[disabled],
html input[disabled] {
    cursor: default;
}

/**
 * 1. Address box sizing set to `content-box` in IE 8/9.
 * 2. Remove excess padding in IE 8/9.
 */

input[type="checkbox"],
input[type="radio"] {
    box-sizing: border-box; /* 1 */
    padding: 0; /* 2 */
}

/**
 * 1. Address `appearance` set to `searchfield` in Safari 5 and Chrome.
 * 2. Address `box-sizing` set to `border-box` in Safari 5 and Chrome
 *    (include `-moz` to future-proof).
 */

input[type="search"] {
    -webkit-appearance: textfield; /* 1 */
    -moz-box-sizing: content-box;
    -webkit-box-sizing: content-box; /* 2 */
    box-sizing: content-box;
}

/**
 * Remove inner padding and search cancel button in Safari 5 and Chrome
 * on OS X.
 */

input[type="search"]::-webkit-search-cancel-button,
input[type="search"]::-webkit-search-decoration {
    -webkit-appearance: none;
}

/**
 * Remove inner padding and border in Firefox 4+.
 */

button::-moz-focus-inner,
input::-moz-focus-inner {
    border: 0;
    padding: 0;
}

/**
 * 1. Remove default vertical scrollbar in IE 8/9.
 * 2. Improve readability and alignment in all browsers.
 */

textarea {
    overflow: auto; /* 1 */
    vertical-align: top; /* 2 */
}

/* ==========================================================================
   Tables
   ========================================================================== */

/**
 * Remove most spacing between table cells.
 */

table {
    border-collapse: collapse;
    border-spacing: 0;
}


/* CUSTOM XML STYLES */

body {
    font-family: 'Open Sans', sans-serif;
}

a {
    color: #276abd;
}

.container-page {
    margin:0;
}

.container-header {
    background: #ebebeb;
    border-bottom:solid 1px #cccccc;
    padding: 20px 2%;
}

.container-header h1 {
    margin: 0 0 15px 0;
    padding: 0 0 0 40px;
    font-size: 20px;
    line-height: 32px;
    color: #276abd;
    font-weight: 700;
    background: url('/assets/images/rss-feed.png') no-repeat 0 1px;
    min-height: 30px
}

.container-header h2 {
    margin: 0;
    padding: 0;
    font-size: 16px;
    line-height: 24px;
    color: #333333;
    font-weight: 400;
}

.content {
    float: left;
    width: 66%;
    border-right: solid 1px #cccccc;
}

.how-to {
    float: left;
    width: 31%;
    padding: 0 1%;
    font-size: 14px;
}

.how-to h4 {
    color: #276abd;
    font-size: 18px;
    line-height: 20px;
}

.entries {
    margin: 20px 0 0 0;
    padding: 0;
    list-style: none;
}

.entries .entry {
    padding: 10px 2% 20px 2%;
}

.entries .entry:nth-child(even) {
    background: #ebebeb;
    border-top: solid 1px #cccccc;
    border-bottom: solid 1px #cccccc;
}

.entries .entry .entry-header {
    color: #276abd;
    font-size: 18px;
    line-height: 20px;
    border-bottom:#276abd;
    padding: 0 0 8px 0;
    margin: 0 0 10px 0;
}

.entries .entry .date {
    margin: 0;
    padding: 0;
    font-size: 12px;
    line-height: 20px;
    color: #999999;
}

.entries .entry .entry-content {
    margin: 10px 0;
    padding: 0;
    font-size: 14px;
    line-height: 20px;
}

.entries .entry .container-categories {
    margin: 0;
    padding: 0;
    font-size: 13px;
}

.entries .entry .container-categories p {
    margin: 0;
    padding: 0;
}


.entries .entry .container-categories .categories .category-label {
    color: #276abd;
    font-weight: 700;
    font-size: 15px;
}

.entries .entry .container-categories .tags .tag-label {
    color: #276abd;
    font-weight: 700;
    font-size: 15px;
}

.entries .entry .container-categories .first-tag .tag-label {
    display: inline;
}

/* =============================================================================
   748px and Down
   These styles take affect at devices with widths less than or equal to 748px.
   ========================================================================== */

@media only screen and (max-width: 748px) {
    .content {
        float: none;
        width: 100%;
    }

    .how-to {
        float: none;
        width: 100%;
    }
}
```

<br>
<br>


## Create atom.xsl under the /assets/ folder and paste this content

```
<?xml version="1.0" encoding="utf-8"?>
<xsl:stylesheet version="1.0"
                xmlns:xsl="http://www.w3.org/1999/XSL/Transform"
                xmlns:atom="http://www.w3.org/2005/Atom"
                xmlns:dc="http://purl.org/dc/elements/1.1/"
                xmlns:taxo="http://purl.org/rss/1.0/modules/taxonomy/">
  <xsl:output method="html" encoding="utf-8"/>
  <xsl:template match="/">
    <html>
      <xsl:apply-templates select="/atom:feed"/>
    </html>
  </xsl:template>
  <xsl:template match="/atom:feed">
    <head>
      <title><xsl:value-of select="atom:title"/></title>
      <meta http-equiv="X-UA-Compatible" content="IE=edge,chrome=1"/>
      <link href='https://fonts.googleapis.com/css?family=Open+Sans:400' rel='stylesheet' type='text/css' />
      <link href='https://fonts.googleapis.com/css?family=Open+Sans:700' rel='stylesheet' type='text/css' />
	  <link rel="stylesheet" type="text/css" href="/assets/atom.css" />
      <script src="https://ajax.googleapis.com/ajax/libs/jquery/1.8.2/jquery.min.js"></script>
    </head>
    <body>
      <div class="container-header">
        <div class="container-page">
          <h1>Atom Feed for <xsl:value-of select="atom:title"/></h1>
          <h2><xsl:value-of select="atom:subtitle"/></h2>
        </div>
      </div>
      <div class="container-page">
        <div class="content">
          <ul class="entries">
            <xsl:apply-templates select="atom:entry"/>
          </ul>
        </div>
        <div class="how-to">
          <h4>Subscribe to this feed</h4>
          <p>You are viewing a feed that contains frequently updated content. You can subscribe to this RSS feed in a number of ways, including the following:</p>
          <ul>
            <li>Drag the URL of the RSS feed into your News Reader</li>
            <li>Cut and paste the URL of the RSS feed into your News Reader</li>
          </ul>
        </div>
      </div>
    </body>
  </xsl:template>
  <!-- LOOP THROUGH BLOG ENTRIES -->
  <xsl:template match="atom:entry">
    <li class="entry">
      <a class="entry-header" href="{atom:link/@href}" target="_blank"><xsl:value-of select="atom:title"/></a>
      <p class="date">
        <span class="feedDate">
          <xsl:call-template name="FormatDateAtom">
            <xsl:with-param name="DateTime" select="atom:published"/>
          </xsl:call-template>
        </span> | <xsl:value-of select="atom:author"  /></p>
      <p class="entry-content"><xsl:value-of select="atom:summary" /></p>
      <!-- <div class="container-categories">
        <span class="tags">
          <span class="tag-label">Tags: </span>
          <span>
            <xsl:value-of select="taxo:topics" />
          </span>
        </span>
      </div> -->
    </li>
  </xsl:template>
  <!-- CUSTOM DATE FORMAT -->
  <xsl:template name="FormatDateAtom">
    <xsl:param name="DateTime" />
    <xsl:variable name="year">
      <xsl:value-of select="substring($DateTime,1,4)" />
    </xsl:variable>
    <xsl:variable name="month-temp">
      <xsl:value-of select="substring-after($DateTime,'-')" />
    </xsl:variable>
    <xsl:variable name="month">
      <xsl:value-of select="substring-before($month-temp,'-')" />
    </xsl:variable>
    <xsl:variable name="day-temp">
      <xsl:value-of select="substring-after($month-temp,'-')" />
    </xsl:variable>
    <xsl:variable name="day">
      <xsl:value-of select="substring($day-temp,1,2)" />
    </xsl:variable>
    <xsl:choose>
      <xsl:when test="$month = '01'">January</xsl:when>
      <xsl:when test="$month = '02'">February</xsl:when>
      <xsl:when test="$month = '03'">March</xsl:when>
      <xsl:when test="$month = '04'">April</xsl:when>
      <xsl:when test="$month = '05'">May</xsl:when>
      <xsl:when test="$month = '06'">June</xsl:when>
      <xsl:when test="$month = '07'">July</xsl:when>
      <xsl:when test="$month = '08'">August</xsl:when>
      <xsl:when test="$month = '09'">September</xsl:when>
      <xsl:when test="$month = '10'">October</xsl:when>
      <xsl:when test="$month = '11'">November</xsl:when>
      <xsl:when test="$month = '12'">December</xsl:when>
    </xsl:choose>
    <xsl:value-of select="' '"/>
    <!--Jan-->
    <xsl:value-of select="$day"/>
    <xsl:value-of select="', '"/>
    <xsl:value-of select="$year"/>
    <!--Jan 18-->
    <!--<xsl:value-of select="', '"/>-->
    <!--Jan 18, -->
    <!--<xsl:value-of select="$year"/>-->
    <!--Jan 18, 2010-->
  </xsl:template>
</xsl:stylesheet>
```


<style>
    pre.html {
        background-color: #e9f5db;
        padding: 2vw;
        border-radius: 20px;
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
    }
</style>