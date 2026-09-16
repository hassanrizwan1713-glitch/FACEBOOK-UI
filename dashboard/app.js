const isLoggedIn = localStorage.getItem("isLoggedIn");

if (isLoggedIn !== "true") {

    window.location.href = "../login-page/index.html";

}


// ==========================================
// GET REGISTERED USER
// ==========================================

const registeredUser =
    JSON.parse(localStorage.getItem("user"));


// ==========================================
// SHOW USER INFORMATION
// ==========================================

if (registeredUser) {

    const fullName =
        `${registeredUser.firstName} ${registeredUser.surName}`;

    const firstName =
        registeredUser.firstName;


    const sidebarUserName =
        document.getElementById("sidebarUserName");

    const postUserName =
        document.getElementById("postUserName");

    const formUserName =
        document.getElementById("formUserName");


    if (sidebarUserName) {
        sidebarUserName.textContent = fullName;
    }


    if (postUserName) {
        postUserName.textContent = firstName;
    }


    if (formUserName) {
        formUserName.textContent = fullName;
    }

}


// ==========================================
// POST FORM ELEMENTS
// ==========================================

const postFormCard =
    document.getElementById("postFormCard");

const postText =
    document.getElementById("postText");

const characterCount =
    document.getElementById("characterCount");

const postsContainer =
    document.getElementById("postsContainer");


// ==========================================
// OPEN POST BOX
// ==========================================

function openPostBox() {

    postFormCard.style.display = "block";

    postText.focus();

}


// ==========================================
// CLOSE POST BOX
// ==========================================

function closePostBox() {

    postFormCard.style.display = "none";

    postText.value = "";

    characterCount.textContent = "0";

}


// ==========================================
// CHARACTER COUNT
// ==========================================

postText.addEventListener("input", function () {

    characterCount.textContent =
        postText.value.length;

});


// ==========================================
// GET POSTS FROM LOCAL STORAGE
// ==========================================

let posts =
    JSON.parse(localStorage.getItem("posts")) || [];


// ==========================================
// CREATE POST
// ==========================================

function createPost() {

    const text =
        postText.value.trim();


    // Empty post validation

    if (!text) {

        alert("Please write something before posting!");

        postText.focus();

        return;
    }


    // User check

    if (!registeredUser) {

        alert("User information not found!");

        return;
    }


    // Create post object

    const newPost = {

        id: Date.now(),

        text: text,

        userName:
            `${registeredUser.firstName} ${registeredUser.surName}`,

        time:
            new Date().toLocaleString()

    };


    // Add new post at beginning

    posts.unshift(newPost);


    // Save posts

    localStorage.setItem(
        "posts",
        JSON.stringify(posts)
    );


    // Clear form

    postText.value = "";

    characterCount.textContent = "0";

    postFormCard.style.display = "none";


    // Show posts

    displayPosts();

}


// ==========================================
// DISPLAY POSTS
// ==========================================

function displayPosts() {

    postsContainer.innerHTML = "";


    if (posts.length === 0) {

        return;

    }


    posts.forEach(function (post) {

        const postCard =
            document.createElement("div");


        postCard.className =
            "card user-post";


        postCard.innerHTML = `

            <div class="post-header">

                <div class="post-av user-avatar">
                    ${getInitials(post.userName)}
                </div>

                <div class="post-user-info">

                    <div class="post-name">
                        ${escapeHTML(post.userName)}
                    </div>

                    <div class="post-time">
                        ${escapeHTML(post.time)}
                        ·
                        <i class="fa-solid fa-earth-americas"></i>
                    </div>

                </div>

                <div class="post-icons">

                    <div
                        class="icon-btn delete-post"
                        onclick="deletePost(${post.id})"
                        title="Delete post">

                        <i class="fa-solid fa-trash"></i>

                    </div>

                </div>

            </div>


            <div class="post-text">
                ${escapeHTML(post.text)}
            </div>


            <div class="post-stats">

                <span>
                    👍 0
                </span>

                <span>
                    0 comments
                </span>

            </div>


            <div class="post-footer">

                <div
                    class="pf-btn"
                    onclick="likePost(this)">

                    <i class="fa-regular fa-thumbs-up"></i>

                    <span>Like</span>

                </div>


                <div class="pf-btn">

                    <i class="fa-regular fa-comment"></i>

                    <span>Comment</span>

                </div>


                <div class="pf-btn">

                    <i class="fa-solid fa-share"></i>

                    <span>Share</span>

                </div>

            </div>

        `;


        postsContainer.appendChild(postCard);

    });

}


// ==========================================
// DELETE POST
// ==========================================

function deletePost(id) {

    const confirmDelete =
        confirm("Are you sure you want to delete this post?");


    if (!confirmDelete) {
        return;
    }


    posts =
        posts.filter(function (post) {

            return post.id !== id;

        });


    localStorage.setItem(
        "posts",
        JSON.stringify(posts)
    );


    displayPosts();

}


// ==========================================
// LIKE POST
// ==========================================

function likePost(button) {

    button.classList.toggle("liked");


    const icon =
        button.querySelector("i");


    if (button.classList.contains("liked")) {

        icon.classList.remove("fa-regular");

        icon.classList.add("fa-solid");

    } else {

        icon.classList.remove("fa-solid");

        icon.classList.add("fa-regular");

    }

}


// ==========================================
// GET INITIALS
// ==========================================

function getInitials(name) {

    const words =
        name.trim().split(" ");


    if (words.length === 1) {

        return words[0]
            .substring(0, 2)
            .toUpperCase();

    }


    return (
        words[0][0] +
        words[words.length - 1][0]
    ).toUpperCase();

}


// ==========================================
// SECURITY: ESCAPE HTML
// ==========================================

function escapeHTML(value) {

    const div =
        document.createElement("div");

    div.textContent = value;

    return div.innerHTML;

}


// ==========================================
// SEE MORE
// ==========================================

function seeMoreHandler() {

    alert("More options will be available soon.");

}


// ==========================================
// LOGOUT
// ==========================================

function logoutHandler() {

    localStorage.removeItem("isLoggedIn");

    window.location.href =
        "../login-page/index.html";

}


// ==========================================
// DISPLAY POSTS ON PAGE LOAD
// ==========================================

displayPosts();

