const elList = document.querySelector(".list")

fetch("https://jsonplaceholder.typicode.com/comments                                                                                                                                                                                                                                            ", {
    method: "GET"
})

    .then((res) => res.json())
    .then((data) => renderCountries(data))
    .catch((error) => alert(error))

function renderCountries(data) {
    data.forEach((country) => {
        let html =
            `  
          <div class="w-25">
           <img src="https://picsum.photos/300/300" alt="" width="240" height="300">
           <h4>${country.name}</h4>
           <p>${country.body}</p>           
          </div>
            `
elList.insertAdjacentHTML("beforeend", html)
    });
}
