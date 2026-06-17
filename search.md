---
layout: postbase
title: Search Results
titletag: Search Results
description: Search results
---

<form class="search-page-search" action="{% link search.md %}" method="get">
  <!-- <label for="search-box">Search</label> -->
  <input type="text" id="search-box" name="query">
  <input type="submit" value="search">
</form>

<h2 class="title-search"></h2>

<div id="search-results"></div>

<script>
  window.store = {
    {% for post in site.pages %}
      "{{ post.url | slugify }}": {
        "title": {{ post.title | xml_escape | strip_newlines | jsonify }},
        "category": "{{ post.category | xml_escape }}",
        "content": {{ post.content | strip_html | strip_newlines | jsonify }},
		"description": {{post.description | xml_escape | strip_newlines | jsonify }},
        "url": "{{ post.url | xml_escape }}"
      }
    ,{% endfor%}
    {% for post in site.blogposts %}
      "{{ post.url | slugify }}": {
        "title": {{ post.title | xml_escape | strip_newlines | jsonify }},
        "category": "{{ post.category | xml_escape }}",
        "content": {{ post.content | strip_html | strip_newlines | jsonify }},
		"description": {{post.description | xml_escape | strip_newlines | jsonify }},
        "url": "{{ post.url | xml_escape }}"
      }
      {% unless forloop.last %},{% endunless %}
    {% endfor %},
	{% for post in site.pageshtml %}
      "{{ post.url | slugify }}": {
        "title": {{ post.title | xml_escape | strip_newlines | jsonify }},
        "content": {{ post.content | strip_html | strip_newlines | jsonify }},
		"description": {{post.description | xml_escape | strip_newlines | jsonify }},
        "url": "{{ post.url | xml_escape }}"
      }
      {% unless forloop.last %},{% endunless %}
    {% endfor %}
  };
</script>
<script src="/assets/js/lunr.min.js"></script>
<script src="/assets/js/search.js"></script>


<script>
	var postArray = Array.from(document.querySelectorAll('article'));
	var postHideNumber = 7;
  
	for (var i in postArray) {
	  if (i > 7) {
		postArray[i].setAttribute('style', 'display:none;');
	  }
	}
  
	var shownArticleCount = postArray.filter(function(article) {
	  return article.style.display !== 'none';
	}).length;
  
	if (shownArticleCount < 5 || shownArticleCount === postArray.length) {
	  document.querySelector('.showPostsButton').style.display = 'none';
	}
  
	document.querySelector('.main-content-container').insertAdjacentHTML('beforeend', '<div class="showPostsButton button" onclick="showPosts();">Load More</div>');
  
	function showPosts() {
	  postHideNumber = postHideNumber + 7;
	  for (var i in postArray) {
		if (i < postHideNumber) {
		  postArray[i].setAttribute('style', 'display:block;');
		}
	  }
  
	  var updatedShownArticleCount = postArray.filter(function(article) {
		return article.style.display !== 'none';
	  }).length;
  
	  if (updatedShownArticleCount < 5 || updatedShownArticleCount === postArray.length) {
		document.querySelector('.showPostsButton').style.display = 'none';
	  }
	}
  </script>
