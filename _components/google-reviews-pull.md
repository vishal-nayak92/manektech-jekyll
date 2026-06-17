---
layout: page-full
---

# Review Pull Vercel Setup

1. Make sure the github-review.rb plugin is in the plugins folder


2. Go here to find the id number of the business. use the address and add the firm name to make sure you're getting the exact business

    [https://developers.google.com/maps/documentation/javascript/examples/places-placeid-finder](https://developers.google.com/maps/documentation/javascript/examples/places-placeid-finder)


3. On Vercel setup these Environmental Variables:
```
	Key               |     Value
	GOOGLE_API_KEY          AIzaSyDaQeodrvxMgq9K4Q5Z3_Qi8yUFUF5cUCM
	GOOGLE_PLACE_ID         place ID
```

	**Then redeploy the website. Also make sure the VERCEL_DEPLOY_URL is setup for nightly deployments**


	Once html is all setup, test locally by:

	```
	export GOOGLE_API_KEY=AIzaSyDaQeodrvxMgq9K4Q5Z3_Qi8yUFUF5cUCM
	export GOOGLE_PLACE_ID=place id
	```
	then build

4. To get the "READ GOOGLE REVIEWS URL" google the exact name of the Firm/GMB name and put "Reviews" after. In the URL bar, right click and select "Copy clean link"


# Review Pull Cpanel Setup


1. In the update_jeykll file add


	wget -O ./github/_data/reviews.json "https://maps.googleapis.com/maps/api/place/details/json?place_id=[ID-NUMBER-HERE]&fields=rating,user_ratings_total&key=AIzaSyDaQeodrvxMgq9K4Q5Z3_Qi8yUFUF5cUCM"

2. Go here to find the id number. use the address and add the firm name to make sure youre getting the exact business

	https://developers.google.com/maps/documentation/javascript/examples/places-placeid-finder


3. create a _data file named reviews.json and run the wget script to get the data

    wget -O ./_data/reviews.json "https://maps.googleapis.com/maps/api/place/details/json?place_id=[ID-NUMBER-HERE]&fields=rating,user_ratings_total&key=AIzaSyDaQeodrvxMgq9K4Q5Z3_Qi8yUFUF5cUCM"

    The review json should look like this:
    ```
        {
        "html_attributions" : [],
        "result" : 
        {
            "rating" : 4.8,
            "user_ratings_total" : 106
        },
        "status" : "OK"
        }
    ```

4. In the gitignore file add: _data/reviews.json

5. To get the "READ GOOGLE REVIEWS URL" google the exact name of the Firm/GMB name and put "Reviews" after. In the URL bar, right click and select "Copy clean link"


### HTML

<pre class="html">
<code>
         &lt;div class="badge-container"&gt;
             &lt;a href="READ GOOGLE REVIEWS URL" target="_blank" rel="noopener"&gt;
               &lt;div class="reviews-client"&gt;
                 &lt;img src="/assets/images/google-logo.png" class="g-logo" alt="google logo"&gt;
				 &lt;div&gt;
					&lt;span class="main-review"&gt;{ site.data.reviews.result.rating } &lt;/span&gt;
					&lt;span class="stars"&gt;
                        &lt;svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"&gt;&lt;!--!Font Awesome Free 6.7.2 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc.--&gt;&lt;path d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z"/&gt;&lt;/svg&gt;
                    	&lt;svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"&gt;&lt;!--!Font Awesome Free 6.7.2 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc.--&gt;&lt;path d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z"/&gt;&lt;/svg&gt;
                        &lt;svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"&gt;&lt;!--!Font Awesome Free 6.7.2 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc.--&gt;&lt;path d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z"/&gt;&lt;/svg&gt;
                        &lt;svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"&gt;&lt;!--!Font Awesome Free 6.7.2 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc.--&gt;&lt;path d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z"/&gt;&lt;/svg&gt;
                        &lt;svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"&gt;&lt;!--!Font Awesome Free 6.7.2 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc.--&gt;&lt;path d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z"/&gt;&lt;/svg&gt;
					&lt;/span&gt;
					&lt;span class="total"&gt;{ site.data.reviews.result.user_ratings_total } Google reviews &lt;/span&gt;
				&lt;/div&gt;
               &lt;/div&gt;
             &lt;/a&gt;
         &lt;/div&gt;
</code>
</pre>

** update single brackets to be double **

### Styles

<pre class="css">
<code>
.badge-container a {
	text-decoration: none;
	.reviews-client{
		color:$black;
		box-shadow: #5c5c5c 1px 1px 1vw;
		background-color: $white;
		padding:.7vw .5vw;
		display: flex;
		gap:1vw;
		justify-content: center;
		align-items: center;
		text-align: left;
		width:15vw;
		position: absolute;
		bottom:-8vw;
		right:0vw;
		transition: .3s;
		border-radius: 10px;
		&:hover{
			box-shadow: #000 2px 2px 1vw;
		}
		.stars svg {fill: #ffcc00;padding-left:0vw;width:1.2vw;height:auto;}
		.g-logo{
			width:2.7vw;
			height:auto;
			position: relative;
		}
		.main-review{
			font-weight: 700;
			color: #9aa0a6;
			font-size: 1.5vw;
		}
		.total{
			display: block;
			font-size: .9vw;
		}
		@media only screen and (max-width: 1440px) {
			width:18.5vw;
			bottom:-10vw;
			.main-review{
				font-size: 1.9vw;
			}
			.stars svg{
				width:1.4vw;
			}
			.g-logo{
				width:4vw;
			}
			.total{
				font-size: 1.2vw;
			}
		}
		@media only screen and (max-width: 1100px) {
			gap:1.8vw;
			width:26vw;
			.main-review{
				font-size: 2.7vw;
			}
			.stars svg{
				width:2vw;
			}
			.g-logo{
				width:5vw;
			}
			.total{
				font-size: 1.6vw;
			}
		}
		@media only screen and (max-width: 767px) {
			gap:2vw;
			width:40vw;
			bottom:-20vw;
			right:25vw;
			.main-review{
				font-size: 4.5vw;
			}
			.stars svg{
				width:3.5vw;
			}
			.g-logo{
				width:8.9vw;
			}
			.total{
				font-size: 2.5vw;
			}
		}
		@media only screen and (max-width: 480px) {
			gap:3vw;
			width:53vw;
			right:17vw;
			bottom:-25vw;
			padding: 1.9vw .5vw;
			.main-review{
				font-size: 5.8vw;
			}
			.stars svg{
				width:4.5vw;
			}
			.g-logo{
				width:11.8vw;
			}
			.total{
				font-size: 3.5vw;
			}
		}
	}
}

</code>
</pre>


<style>
    pre.html {
        background-color: #e9f5db;
        padding: 2vw;
        border-radius:20px;
    }

    pre.script {
        background-color: #cfe1b9;
        padding: 2vw;
        border-radius:20px;
        overflow:scroll;
    }

    pre.css {
        background-color: #b5c99a;
        padding: 2vw;
        border-radius:20px;
    }

    .faq-box {
        border-top: 2px solid #cccccc;
        border-bottom: 2px solid #cccccc;
        overflow: hidden;
        background-color: #fff;
        position:
            relative;
    }

    .faq-box .question {
        font-size: 1.4vw;
        font-weight: 600;
        cursor: pointer;
        padding: 1vw 0;
    }

    .faq-box .answer {
        display: none;
        transition: .5s;
    }

    .faq-box.active .answer {
        display: block;
        padding-bottom: 3vw;
    }

    .faq-box .question::after {
        content: '+';
        font-size: 1.2vw;
        padding-left: 1vw;
    }

    .faq-box.active .question::after {
        content: '-';
        font-size: 1.2vw;
        padding-left: 1vw;
    }
</style>