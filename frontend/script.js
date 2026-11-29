const form = document.getElementById("contactForm");

form.addEventListener("submit", async(e)=>{
   e.preventDefault();

   const name = document.getElementById("name").value;
   const email = document.getElementById("email").value;
   const message = document.getElementById("message").value;

   try{
      const response = await fetch("http://localhost:5000/submit-contact",{
         method: "POST",
         headers: {
            "Content-Type": "application/json"
         },

         body: JSON.stringify({name, email, message})
      })

      const data = await response.json();

      if(response.ok){
         alert("Contact submitted successfully!")

         form.reset();
      } else {
         alert(data.error);
      }
   } catch (error){
      console.log(error); 
   }
})