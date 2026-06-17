---
layout: page-full
---


    <form class="search" action="{% link search.md %}" method="get">
        <input type="text" id="search-box" name="query">
        <input type="submit" value="search">
    </form>





<h3>Goes in the navigation bar</h3>
<pre class="html">
    <code>
        &lt;form class="search" action="{% link search.md %}" method="get"&gt;
            &lt;input type="text" id="search-box" name="query"&gt;
            &lt;input type="submit" value="search"&gt;
        &lt;/form&gt;
    </code>
</pre>




<h3>Goes on the search page</h3>
<pre class="html">
    <code>
        &lt;form class="search-page-search" action="{% link search.md %}" method="get"&gt;
            &lt;input type="text" id="search-box" name="query" placeholder="Search..."&gt;
            &lt;input type="submit" value="search"&gt;
        &lt;/form&gt;

        &lt;ul id="search-results"&gt;&lt;/ul&gt;
    </code>
</pre>


<pre class="script">
    <code>
        &lt;script&gt;
            window.store = &#123;
                &#123;% for post in site.pages %&#125;
                    "&#123;&#123; post.url | slugify &#125;&#125;": &#123;
                    "title": &#123;&#123; post.titletag | xml_escape | strip_newlines | jsonify &#125;&#125;,
                    "category": "&#123;&#123; post.category | xml_escape &#125;&#125;",
                    //"content": &#123;&#123; post.content | strip_html | strip_newlines | jsonify &#125;&#125;,
                    "description": &#123;&#123;post.description | xml_escape | strip_newlines | jsonify &#125;&#125;,
                    "url": "&#123;&#123; post.url | xml_escape &#125;&#125;"
                    &#125;
                    ,&#123;% endfor%&#125;
                    &#123;% for post in site.posts %&#125;
                    "&#123;&#123; post.url | slugify &#125;&#125;": &#123;
                    "title": &#123;&#123; post.titletag | xml_escape | strip_newlines | jsonify &#125;&#125;,
                    "category": "&#123;&#123; post.category | xml_escape &#125;&#125;",
                    //"content": &#123;&#123; post.content | strip_html | strip_newlines | jsonify &#125;&#125;,
                    "description": &#123;&#123;post.description | xml_escape | strip_newlines | jsonify &#125;&#125;,
                    "url": "&#123;&#123; post.url | xml_escape &#125;&#125;"
                    &#125;
                    &#123;% unless forloop.last %&#125;,&#123;% endunless %&#125;
                    &#123;% endfor %&#125;
                &#125;;
                &lt;/script&gt;
            &lt;script src="/assets/js/lunr.min.js"&gt;&lt;/script&gt;
        &lt;script src="/assets/js/search.js"&gt;&lt;/script&gt;
    </code>
</pre>


<pre class="css">
    <code>
        /****************
        SEARCH BAR
        ****************/
        form.search {position: absolute;right: 25vw;}
        #search-box {font-size: 1vw;padding-left: .5vw;}
        input[type="submit"] {font-size: 1vw;text-transform: capitalize;background: #b32722;color: white;padding: 0 .5vw;border: solid #b32722;}
    </code>
</pre>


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
        form.search {position:relative}
        #search-box {font-size: 1vw;padding-left: .5vw;}
        input[type="submit"] {font-size: 1vw;text-transform: capitalize;background: #000;color: white;padding: 0 .5vw;}
    </style>
