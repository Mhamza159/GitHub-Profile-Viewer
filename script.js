const btn1 = document.getElementById("btn1");  // btn ko select kia he
const username = document.getElementById("username"); // input filed ko select kia he

async function fetchUser(userID) {  // async function bnaya he data fetch k lye
  let response = await fetch(`https://api.github.com/users/${userID}`);  // github api se daata fetch kia he
  let result = await response.json();  // json format me convert kia
  // console.log(result);
  displayUser(result)  // yaha se jo data aya usko pass krdia display user k function ko az a argument



}


btn1.addEventListener('click', () => {     // event listner lgaya search ky btn pe

  let userID = username.value;  // jo user username enter karta he usko userID me store karwaya 
  fetchUser(userID);  // async function me pass krdia wo username

})

function displayUser(result) {   // ye function bnaya tha show karne k lye jitna b daata hoga DOM me

  const { avatar_url, name, bio, followers, following, public_repos, html_url } = result   // ye destructuring ki he result me se ye cheze nikali

  if (!avatar_url) {
    let userProfile = document.getElementById("userProfile");
    userProfile.innerHTML = "User Not Found"
    return
  }


  let userProfile = document.getElementById("userProfile");
  userProfile.innerHTML =
    `<div class="left">
          <div class="pic">
            <img src=${avatar_url} alt="" />
          </div>
          <div class="name-data">
            <h2>${name}</h2>
            <p>${bio}</p>
          </div>
        </div>
        <div class="right">
          <div class="data">
            <div class="follower"> 
              <h4>Follower</h4>
              <p>${followers}</p>
            </div>
            <div class="following">
              <h4>Following</h4>
              <p>${following}</p>
            </div>
            <div class="repo">
              <h4>Repo</h4>
              <p>${public_repos}</p>
            </div>
          </div>
          <a href=${html_url} target=_blank>
          <div class="btn-div">
            <button class="view-profile">View Profile</button>
          </div>
          </a>
          
        
          
        </div>`

}

// https://api.github.com/users/