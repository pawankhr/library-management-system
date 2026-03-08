
// ---------- AUTH CHECK (PREVENT DIRECT PAGE ACCESS) ----------
auth.onAuthStateChanged(user => {
if(!user && !window.location.href.includes("index.html")){
window.location="index.html"
}
});


// ---------- REGISTER ----------
function registerUser(){

let email=document.getElementById("email").value
let password=document.getElementById("password").value
let role=document.getElementById("role").value

auth.createUserWithEmailAndPassword(email,password)

.then(user=>{

db.collection("users").doc(user.user.uid).set({
email:email,
role:role
})

alert("Registered successfully")

})

.catch(error=>{
alert(error.message)
})

}


// ---------- LOGIN ----------
function loginUser(){

let email=document.getElementById("email").value
let password=document.getElementById("password").value

auth.signInWithEmailAndPassword(email,password)

.then(user=>{

db.collection("users").doc(user.user.uid).get()

.then(doc=>{

let role=doc.data().role

if(role==="librarian"){
window.location="librarian.html"
}else{
window.location="issuer.html"
}

})

})

.catch(error=>{
alert(error.message)
})

}


// ---------- ADD BOOK ----------
function addBook(){

let title=document.getElementById("title").value
let author=document.getElementById("author").value
let isbn=document.getElementById("isbn").value

if(!title || !author || !isbn){
alert("Please fill all fields")
return
}

db.collection("books").doc(isbn).set({

title:title,
author:author,
isbn:isbn,
status:"Available",
issuedTo:null,
dueDate:null,
fine:0

})
.then(()=>{
alert("Book added successfully")
})

}


// ---------- LIBRARIAN BOOK TABLES ----------
db.collection("books").onSnapshot(snapshot=>{

let allTable=document.getElementById("allBooksTable")
let issuedTable=document.getElementById("issuedBooksTable")

if(!allTable) return

allTable.innerHTML=""
issuedTable.innerHTML=""

snapshot.forEach(doc=>{

let book=doc.data()

// ALL BOOKS TABLE
allTable.innerHTML+=`

<tr>
<td>${book.title}</td>
<td>${book.author}</td>
<td>${book.isbn}</td>
<td>${book.status}</td>
</tr>
`

// ISSUED BOOKS TABLE
if(book.status==="Borrowed"){

issuedTable.innerHTML+=`

<tr>
<td>${book.title}</td>
<td>${book.issuedTo}</td>
<td>${book.dueDate}</td>

<td>
<input value="${book.fine}" onchange="updateFine('${book.isbn}',this.value)">
</td>

<td>
<button onclick="returnBook('${book.isbn}')">Return</button>
</td>

</tr>
`

}

})

})


// ---------- UPDATE FINE ----------
function updateFine(isbn,value){

db.collection("books").doc(isbn).update({
fine:value
})

}


// ---------- RETURN BOOK ----------
function returnBook(isbn){

db.collection("books").doc(isbn).update({

status:"Available",
issuedTo:null,
dueDate:null

})
.then(()=>{
alert("Book returned")
})

}


// ---------- ISSUE BOOK ----------
function issueBook(){

let isbn=document.getElementById("issueISBN").value

if(!isbn){
alert("Enter ISBN")
return
}

let user=auth.currentUser

if(!user){
alert("Login first")
return
}

let issueDate=new Date()
let dueDate=new Date()

dueDate.setDate(issueDate.getDate()+14)

db.collection("books").doc(isbn).update({

status:"Borrowed",
issuedTo:user.email,
dueDate:dueDate.toDateString()

})
.then(()=>{
alert("Book issued")
})

}


// ---------- SHOW BORROWED BOOKS ----------
auth.onAuthStateChanged(user=>{

if(!user) return

let list=document.getElementById("borrowedList")

if(!list) return

db.collection("books")
.where("issuedTo","==",user.email)
.onSnapshot(snapshot=>{

list.innerHTML=""

snapshot.forEach(doc=>{

let book=doc.data()

list.innerHTML+=`

<li>

<b>${book.title}</b><br>
Author: ${book.author}<br>
Due Date: ${book.dueDate}<br>
Fine: ${book.fine}

</li>

`

})

})

})


// ---------- LIBRARIAN SEARCH ----------
function searchAllBooks(){

let keyword=document.getElementById("searchAllBooks").value.toLowerCase()

let rows=document.querySelectorAll("#allBooksTable tr")

rows.forEach(row=>{

let text=row.innerText.toLowerCase()

row.style.display=text.includes(keyword)?"":"none"

})

}


// ---------- ISSUED BOOK SEARCH ----------
function searchIssuedBooks(){

let keyword=document.getElementById("searchIssuedBooks").value.toLowerCase()

let rows=document.querySelectorAll("#issuedBooksTable tr")

rows.forEach(row=>{

let text=row.innerText.toLowerCase()

row.style.display=text.includes(keyword)?"":"none"

})

}


// ---------- ISSUER SEARCH ----------
function searchBooks(){

let keyword=document.getElementById("searchBook").value.toLowerCase()

let results=document.getElementById("searchResults")

results.innerHTML=""

db.collection("books").get().then(snapshot=>{

snapshot.forEach(doc=>{

let book=doc.data()

if(
book.title.toLowerCase().includes(keyword) ||
book.author.toLowerCase().includes(keyword) ||
book.isbn.includes(keyword)
){

results.innerHTML+=`

<li>

<b>${book.title}</b><br>
Author: ${book.author}<br>
ISBN: ${book.isbn}<br>
Status: ${book.status}

</li>

`

}

})

})

}


// ---------- SAVE STUDENT PROFILE ----------
function saveStudentProfile(){

let course=document.getElementById("course").value
let year=document.getElementById("year").value
let semester=document.getElementById("semester").value
let erp=document.getElementById("erp").value

let user=auth.currentUser

if(!user){
alert("Login first")
return
}

db.collection("students").doc(user.uid).set({

email:user.email,
course:course,
year:year,
semester:semester,
erp:erp

})
.then(()=>{
alert("Profile saved")
})

}


// ---------- LOGOUT ----------
function logout(){

auth.signOut()

.then(()=>{
window.location="index.html"
})

.catch(error=>{
alert(error.message)
})

}

