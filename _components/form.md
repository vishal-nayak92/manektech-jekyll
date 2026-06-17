---
layout: page-full
---

# Form
<div class="form">
    <p class="title">Title</p>
    <p>Form Text</p>
    <form action="" method="POST">
        <input class="input-1" type="text" aria-label="Full Name" name="Full Name" placeholder="Full Name" required>
        <input type="tel" class="input-1" aria-label="Phone Number" name="Phone Number" placeholder="Phone Number" required>
        <input type="text" placeholder="Email Address" aria-label="Email Address" name="Email" required>
        <textarea name="Message" placeholder="Write Your Message Here" aria-label="Message" required></textarea>
        <button class="button" type="submit" aria-label="submit" value="button">Submit</button>
    </form>
</div>


<br><br>


<pre class="html">
    <code>
        &lt;div class="form"&gt;
            &lt;p class="title">Title&lt;/p&gt;
            &lt;p>Form Text&lt;/p&gt;
            &lt;form action="" method="POST"&gt;
                &lt;input class="input-1" type="text" aria-label="Full Name" name="Full Name" placeholder="Full Name"
                    required&gt;
                &lt;input type="tel" class="input-1" aria-label="Phone Number" name="Phone Number"
                    placeholder="Phone Number" required&gt;
                &lt;input type=“text” placeholder="Email Address" aria-label="Email Address" name="email" required>
                &lt;textarea name="Message" placeholder="Write Your Message Here" aria-label="Message" required>&lt;/textarea&gt;
                &lt;button class="button" type="submit" aria-label="submit" value="button"&gt;Submit&lt;/button&gt;
            &lt;/form&gt;
        &lt;/div&gt;
    </code>
</pre>

<br><br>


## Checkboxes Example

<pre class="html">
    <code>
            &lt;div&gt;
                &lt;label&gt;How Would You Like To Be Contacted?&lt;/label&gt;
                &lt;p&gt;Check all that apply.&lt;/p&gt;
                &lt;div&gt;
                    &lt;input type="checkbox" id="Phone" name="How Would You Like To Be Contacted?" value="Phone"&gt;
                    &lt;label for="Phone"&gt;Phone&lt;/label&gt;
                &lt;/div&gt;
                &lt;div&gt;
                    &lt;input type="checkbox" id="Email" name="How Would You Like To Be Contacted?" value="Email"&gt;
                    &lt;label for="Email"&gt;Email&lt;/label&gt;
                &lt;/div&gt;
            &lt;/div&gt;
    </code>
</pre>

<br><br>

## Select State Option
<pre class="html">
    <code>
            &lt;div&gt;
                &lt;label for="usstates"&gt;US States &lt;span&gt;*&lt;/span&gt;&lt;/label&gt;
                &lt;select name="US State" id="usstates" aria-invalid="false" aria-labelledby="usstates" required&gt;
                    &lt;option value="" selected disabled&gt;Please Select&lt;/option&gt;
                    &lt;option value="AL"&gt;Alabama&lt;/option&gt;
                    &lt;option value="AK"&gt;Alaska&lt;/option&gt;
                    &lt;option value="AZ"&gt;Arizona&lt;/option&gt;
                    &lt;option value="AR"&gt;Arkansas&lt;/option&gt;
                    &lt;option value="CA"&gt;California&lt;/option&gt;
                    &lt;option value="CO"&gt;Colorado&lt;/option&gt;
                    &lt;option value="CT"&gt;Connecticut&lt;/option&gt;
                    &lt;option value="DE"&gt;Delaware&lt;/option&gt;
                    &lt;option value="FL"&gt;Florida&lt;/option&gt;
                    &lt;option value="GA"&gt;Georgia&lt;/option&gt;
                    &lt;option value="HI"&gt;Hawaii&lt;/option&gt;
                    &lt;option value="ID"&gt;Idaho&lt;/option&gt;
                    &lt;option value="IL"&gt;Illinois&lt;/option&gt;
                    &lt;option value="IN"&gt;Indiana&lt;/option&gt;
                    &lt;option value="IA"&gt;Iowa&lt;/option&gt;
                    &lt;option value="KS"&gt;Kansas&lt;/option&gt;
                    &lt;option value="KY"&gt;Kentucky&lt;/option&gt;
                    &lt;option value="LA"&gt;Louisiana&lt;/option&gt;
                    &lt;option value="ME"&gt;Maine&lt;/option&gt;
                    &lt;option value="MD"&gt;Maryland&lt;/option&gt;
                    &lt;option value="MA"&gt;Massachusetts&lt;/option&gt;
                    &lt;option value="MI"&gt;Michigan&lt;/option&gt;
                    &lt;option value="MN"&gt;Minnesota&lt;/option&gt;
                    &lt;option value="MS"&gt;Mississippi&lt;/option&gt;
                    &lt;option value="MO"&gt;Missouri&lt;/option&gt;
                    &lt;option value="MT"&gt;Montana&lt;/option&gt;
                    &lt;option value="NE"&gt;Nebraska&lt;/option&gt;
                    &lt;option value="NV"&gt;Nevada&lt;/option&gt;
                    &lt;option value="NH"&gt;New Hampshire&lt;/option&gt;
                    &lt;option value="NJ"&gt;New Jersey&lt;/option&gt;
                    &lt;option value="NM"&gt;New Mexico&lt;/option&gt;
                    &lt;option value="NY"&gt;New York&lt;/option&gt;
                    &lt;option value="NC"&gt;North Carolina&lt;/option&gt;
                    &lt;option value="ND"&gt;North Dakota&lt;/option&gt;
                    &lt;option value="OH"&gt;Ohio&lt;/option&gt;
                    &lt;option value="OK"&gt;Oklahoma&lt;/option&gt;
                    &lt;option value="OR"&gt;Oregon&lt;/option&gt;
                    &lt;option value="PA"&gt;Pennsylvania&lt;/option&gt;
                    &lt;option value="RI"&gt;Rhode Island&lt;/option&gt;
                    &lt;option value="SC"&gt;South Carolina&lt;/option&gt;
                    &lt;option value="SD"&gt;South Dakota&lt;/option&gt;
                    &lt;option value="TN"&gt;Tennessee&lt;/option&gt;
                    &lt;option value="TX"&gt;Texas&lt;/option&gt;
                    &lt;option value="UT"&gt;Utah&lt;/option&gt;
                    &lt;option value="VT"&gt;Vermont&lt;/option&gt;
                    &lt;option value="VA"&gt;Virginia&lt;/option&gt;
                    &lt;option value="WA"&gt;Washington&lt;/option&gt;
                    &lt;option value="WV"&gt;West Virginia&lt;/option&gt;
                    &lt;option value="WI"&gt;Wisconsin&lt;/option&gt;
                    &lt;option value="WY"&gt;Wyoming&lt;/option&gt;
                &lt;/select&gt;
            &lt;/div&gt;
    </code>
</pre>
<br><br>

## Disclaimer Box

<pre class="html">
    <code>
            &lt;label class="disc" aria-label="I have read the disclaimer"&gt;
                &lt;input type="checkbox" aria-label="I have read the disclaimer" name="I have read the disclaimer" value="Yes" required&gt;
                &lt;p&gt;I have read the disclaimer *&lt;/p&gt;
            &lt;/label&gt;
    </code>
</pre>

<br><br>


## Form with Upload Attachment

<br><br>


<pre class="html">
    <code>
        <b>add:</b>
        
        accept-charset="utf-8" enctype="multipart/form-data"
         
        <b>to form tag line </b>

        <i>Example:</i>

        &lt;form action="" method="POST" accept-charset="utf-8" enctype="multipart/form-data"&gt;
        <br>
        <b>Put this input section where the attachment will be going</b>

        &lt;label class="custom-file-upload"&gt;
            &lt;input onchange="showname()" id="file" accept="image/jpeg,image/png,image/gif,image/svg+xml,application/pdf,image/x-eps,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document" name="Attachment" type="file"&gt;
            &lt;span id="image-upload"&gt;Attach Your Files &lt;svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"&gt;
                &lt;path d="M17.004 5H9C7.162 5 5.414 5.737 4.076 7.076C2.737 8.415 2 10.163 2 12C2 13.838 2.737 15.586 4.076 16.924C5.414 18.263 7.162 19 9 19H17V17H9C7.697 17 6.45 16.471 5.49 15.51C4.529 14.55 4 13.303 4 12C4 10.698 4.529 9.451 5.49 8.49C6.45 7.529 7.697 7 9 7H17V6L17.001 7H17.004C17.794 7 18.543 7.314 19.113 7.886C19.684 8.457 19.999 9.208 20 10.002C19.9997 10.3947 19.9214 10.7835 19.7696 11.1457C19.6179 11.5079 19.3957 11.8363 19.116 12.112C18.8392 12.3922 18.5098 12.6148 18.1466 12.7672C17.7835 12.9196 17.3938 12.9987 17 13H9C8.86963 12.9984 8.74086 12.9711 8.62108 12.9196C8.50129 12.8681 8.39286 12.7935 8.302 12.7C8.20794 12.609 8.13283 12.5003 8.08099 12.3802C8.02916 12.2601 8.00163 12.1308 8 12C8 11.748 8.11 11.493 8.301 11.302C8.39171 11.2079 8.50021 11.1327 8.6202 11.0809C8.7402 11.029 8.86929 11.0015 9 11H17V9H9C8.21 9 7.459 9.315 6.886 9.889C6.314 10.461 6 11.211 6 12C6 12.789 6.314 13.54 6.888 14.114C7.16401 14.3939 7.49277 14.6164 7.85529 14.7685C8.21781 14.9205 8.60688 14.9992 9 15H17.001C17.6572 14.9995 18.3068 14.8691 18.9123 14.6163C19.5178 14.3635 20.0673 13.9933 20.529 13.527C20.9948 13.0652 21.3644 12.5156 21.6167 11.9101C21.8689 11.3047 21.9988 10.6552 21.9987 9.99929C21.9986 9.34337 21.8686 8.69395 21.6161 8.08854C21.3637 7.48313 20.9939 6.93371 20.528 6.472C20.0674 6.0055 19.5186 5.63515 18.9137 5.38246C18.3087 5.12977 17.6596 4.99976 17.004 5Z" fill="#807E7E"/&gt;
                                     &lt;/svg&gt;&lt;/span&gt;
        &lt;/label&gt;
        <br>
         &lt;script&gt;
            function showname() {document.getElementById('image-upload').innerHTML = document.getElementById('file').files[0].name};
         &lt;/script&gt;

    </code>
</pre>

<br><br>

## Other examples in html

<div>
    <label>How Would You Like To Be Contacted?</label>
    <div class="mb-1">
       <input type="checkbox" id="Phone" name="How Would You Like To Be Contacted?" value="Phone">
        <label for="Phone" class="checklable">Phone</label>
    </div>
    <div>
        <input type="checkbox" id="Email" name="How Would You Like To Be Contacted?" value="Email">
        <label for="Email" class="checklable">Email</label>
    </div>
</div> 

<div>
    <label>Do you speak English?</label>
    <div>
        <input type="radio" id="speakYes" name="Do you speak English?" placeholder="Do you speak English?" value="Yes">
        <label for="speakYes" class="checklable">Yes</label>
    </div>
    <div>
        <input type="radio" id="speakNo" name="Do you speak English?" placeholder="Do you speak English?" value="No">
        <label for="speakNo" class="checklable">No</label>
    </div>
</div>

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
    }
</style>


