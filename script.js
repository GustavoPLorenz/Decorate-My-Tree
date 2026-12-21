const firebaseConfig = {
  apiKey: "AIzaSyASSSL_Pp-Cyn-5Z_FOL8na3YbE-ohQ_xk",
  authDomain: "christmastree-6e91c.firebaseapp.com",
  databaseURL: "https://christmastree-6e91c-default-rtdb.firebaseio.com",
  projectId: "christmastree-6e91c",
  storageBucket: "christmastree-6e91c.firebasestorage.app",
  messagingSenderId: "1077554265878",
  appId: "1:1077554265878:web:b820d486e0c9d803285a37"
};

firebase.initializeApp(firebaseConfig);
const notebook = firebase.database().ref("gifts");
 
 
const tree = document.getElementById("tree");
const count = document.getElementById("count");
const hint = document.getElementById("hint");
const hangButton = document.getElementById("hangButton");
const cancelButton = document.getElementById("cancelButton");
 
const writeBox = document.getElementById("writeBox");
const form = document.getElementById("form");
const nameInput = document.getElementById("nameInput");
const messageInput = document.getElementById("messageInput");
const formCancel = document.getElementById("formCancel");
 
const readBox = document.getElementById("readBox");
const readGift = document.getElementById("readGift");
const readMessage = document.getElementById("readMessage");
const readName = document.getElementById("readName");
const closeButton = document.getElementById("closeButton");
 
 
let tapX = 0;
let tapY = 0;
let giftCount = 0;
let placing = false;
 
 
function showGift(gift) {
    const image = document.createElement("img");
    image.src = gift.picture;
    image.className = "gift";
    image.style.left = gift.x + "%";
    image.style.top = gift.y + "%";
 
    image.addEventListener("click", function () {
        readGift.src = gift.picture;
        readMessage.textContent = gift.message;
        readName.textContent = "from " + gift.name;
        readBox.showModal();
    });
 
    tree.appendChild(image);
 
    giftCount = giftCount + 1;
    count.textContent = "gifts: " + giftCount;
}
 
 
notebook.on("child_added", function (snapshot) {
    showGift(snapshot.val());
});
 
 
hangButton.addEventListener("click", function () {
    placing = true;
    tree.classList.add("placing");
    hint.hidden = false;
    hangButton.hidden = true;
    cancelButton.hidden = false;
});
 
function stopPlacing() {
    placing = false;
    tree.classList.remove("placing");
    hint.hidden = true;
    hangButton.hidden = false;
    cancelButton.hidden = true;
}
 
cancelButton.addEventListener("click", stopPlacing);
 
 
tree.addEventListener("click", function (event) {
    if (!placing) return;
 
    const box = tree.getBoundingClientRect();
    tapX = Math.round((event.clientX - box.left) / box.width * 100);
    tapY = Math.round((event.clientY - box.top) / box.height * 100);
 
    stopPlacing();
    writeBox.showModal();
});
 
 
form.addEventListener("submit", async function (event) {
    event.preventDefault();

    const selectedGift = form.querySelector(
        "input[name='gift']:checked"
    );

    if (!selectedGift) {
        alert("Please select a gift!");
        return;
    }

    const gift = {
        name: nameInput.value.trim(),
        message: messageInput.value.trim(),
        picture: selectedGift.value,
        x: tapX,
        y: tapY
    };

    try {
        await notebook.push(gift);

        messageInput.value = "";
        nameInput.value = "";

        writeBox.close();

    } catch (error) {
        console.error("Firebase error:", error);

        alert("Could not save your gift: " + error.message);
    }
});
 
 
formCancel.addEventListener("click", function () {
    writeBox.close();
});
 
closeButton.addEventListener("click", function () {
    readBox.close();
});