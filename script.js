//  if(!firstName.trim() || !lastName.trim() || !email.trim() || !password.trim()){
  //   alert('Input are required')
  // }


let userInfo = JSON.parse(localStorage.getItem('info')) ||[]
// let del = JSON.parse(localStorage.getItem('info')) || []
// let userInfo = []
const signUp = () => {
  let fullName = document.getElementById('signup-fullname').value
  let email = document.getElementById('signup-email').value
  let userName = document.getElementById('signup-username').value
  let password = document.getElementById('signup-password').value
  let confirmPassword = document.getElementById('signup-confirm-password').value
  
  if(fullName.trim() == "" || email.trim()== "" || userName.trim()== "" || password.trim()== "" || confirmPassword.trim()== "") {
    errorMsg.style.display = 'block'

    setTimeout (() => {
  errorMsg.style.display = 'none'
}, 5000)
} else if (password !== confirmPassword) {
  errorMsg.textContent = 'Passwords do not match'
  errorMsg.style.display = 'block'

  setTimeout(() => {
    errorMsg.style.display = 'none'
  }, 5000)
} else {
  let user ={fullName,email,userName,password,confirmPassword}

  const found = userInfo.find(person => person.email == email)
  if (found){
    error.style.display = 'block'
    setTimeout(() =>{
      error.style.display = 'none'
    }, 2000)

    }else {
      userInfo.push(user)
  // localStorage.setItem('info', JSON.stringify(userInfo))
      localStorage.setItem('info', JSON.stringify(userInfo))
      document.getElementById('signup-fullname').value = ''
      document.getElementById('signup-email').value = ''
      document.getElementById('signup-username').value = ''
      document.getElementById('signup-password').value = ''
      document.getElementById('signup-confirm-password').value = ''
  // console.log(userInfo);
      displayUser()

      
    migrate.innerHTML = `<button class="btn-subtle bg-blue border-0 btn-dark w-100 text-white type="button" disabled>
      <span class="spinner-border" aria-hidden="true"></span>
    <span role="status">Loading…</span>
    </button>`

    setTimeout(() =>{
      window.location.href = 'signin.html'
    },5000);

  }
  
  // userInfo.push(user)
  // // localStorage.setItem('info', JSON.stringify(userInfo))
  // localStorage.setItem('info', JSON.stringify(userInfo))
  // // console.log(userInfo);
  // displayUser()
  
}

}

const displayUser = () => {
  document.getElementById('display').innerHTML = '';
  for (let index = 0; index < userInfo.length; index++) {
    const  element = userInfo[index];
    document.getElementById('display').innerHTML += `
    <div class"card mt-4 w-50 bg-dark mx-auto border-sm">
    <div class"card-body">
    <h4 class"card-title text-white text-center my-2">${index + 1}</h4> 
    <p class"card-text text-white text-center my-2">${element.fullName}</p>  
    <p class"card-text text-white text-center my-2">${element.userName}</p>  
    <button type="button" class="btn btn-danger mx-aut0 d-block" onclick="removeItem(${index})">delete</button>
    </div>

    
    `

  }
}

const removeItem =(i)=> {
  let check = confirm('Are you sure you want to delete?')
  if (check){
    userInfo.splice(i,1)
    localStorage.setItem('info', JSON.stringify(userInfo))
    displayUser()
  
  }
}


displayUser()