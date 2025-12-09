// let people = [
//   {
//     name: "John",
//     age: 32,
//     isStudent: false,
//   },
//   {
//     name: "Jane",
//     age: 25,
//     isStudent: true,
//   },
//   {
//     name: "Bob",
//     age: 35,
//     isStudent: false,
//   },
//   {
//     name: "Alice",
//     age: 28,
//     isStudent: true,
//   },
// ];

// let newStudents = people.filter((item) => {
//   return item.isStudent === true;
// });

// console.log(newStudents);



//  fetch API

// fetch("https://jsonplaceholder.typicode.com/users").then((response) => {
//   return response.json();
// }).then((data) => {
//   console.log(data);
// });

// fetch("https://jsonplaceholder.typicode.com/users")
//   .then((res) => res.json())
//   .then((data) => {
//   renderData(data);
//   });

//   function renderData(data) {
//       let html = "";

//     data.forEach((user) => {
//       html += `
//         <div class="user-card">
//             <h2>${user.name}</h2>
//             <p>Email: ${user.email}</p>
//             <p>Phone: ${user.phone}</p>
//             <p>Website: ${user.website}</p>
//         </div>
//       `;
//     });

//     document.body.innerHTML = html;
//   }

//UY ISHI
        
fetch("https://jsonplaceholder.typicode.com/posts")

const container = document.getElementById('postsContainer');

fetch("https://jsonplaceholder.typicode.com/posts")
  .then(response => response.json())
  .then(posts => {
    posts.forEach(post => {
      const card = document.createElement('div');
      card.classList.add('card');

      card.innerHTML = `
        <h2>${post.title}</h2>
        <p><strong>ID:</strong> ${post.id}</p>
        <p><strong>Body:</strong> ${post.body}</p>
      `;

      container.appendChild(card);
    });
  })
  .catch(error => console.error("Xato:", error));





          
