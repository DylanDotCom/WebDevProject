$(document).ready(function() {

	$("#FetchShow").on("click", function(){
		$("#ShowData").empty();
		//$("#ShowData").addClass("Styled");

		$.get("https://api.sampleapis.com/cartoons/cartoons2D", function(data){
     	   console.log(data);
	  	      var Title = data[0].title;
	  	      var Year = data[0].year;
	  	      var Creator = data[0].creator;
	  	      var Rating = data[0].rating;
	  	      var Genre = data[0].genre;
              var Runtime = data[0].runtime_in_minutes;
              var Episodes = data[0].episodes;
              var Image = data[0].image;

	 	    $("#ShowData").append().html("<img src=" + Image + ">" +
			     " \n <h2>" + Title + " </h2>" +
			"\n<h3>Year: " + Year + "</h3> \n <h4>Creator: " + Creator + "</h4> \n <h4>Rating: " + Rating + 
            "</h4> \n <h4>Genre: " + Genre + "</h4> \n <h4>Runtime: " + Runtime + "</h4> \n <h4>Episodes: " + 
            Episodes + "</h4>"
	  	   );
   	    });
 	 });
    

	 
}); 

//Search Page Code
var cartoons = [];
function fetchCartoons() {
    fetch("getCartoons.php")
    .then(response => response.json())
    .then(data => {
        cartoons = data;
        console.log("Cartoons array:", cartoons);
    })
    .catch(error => console.error("yufol: ", error));
}



fetchCartoons();

var list_cartoons = []; 
 function showHint(substring) {
    console.log("WORK");
    list_cartoons = cartoons.filter(element => (element.toLowerCase()).includes(substring.toLowerCase()));
    html_string = "";
    if(list_cartoons.length == 1){
        showHintInfo(list_cartoons[0]);
    } else{
         list_cartoons.forEach(element => {
        html_string = html_string + "<img src='bootstrap/images/"+ element+".png' height = '300px' class = 'hover-pointer' onclick=\"showHintInfo('" + element + "')\";>" + element + "</span> | ";
            }); 
    }
    document.getElementById("txtHint").innerHTML = html_string;
}

function showHintInfo(str) {
    const hintElement = document.getElementById("txtHint");

    if(str.length === 0) {
        hintElement.innerHTML = ""; 
        return;
    }

    fetch(`getSearch.php?q=${str}`)
    .then(response => {
        if(!response.ok) {
            throw new Error(`HTTP error!: ${response.status}`);
        }
        return response.text();
    })
    .then(data => {
        hintElement.innerHTML = data;
    })

    .catch(error => {
        console.error("iube", error);
        hintElement.innerHTML = "Error loading hint.";})
    }

     //Image selecting for avatar
let showModalImages = () => {
   let modal = document.getElementById("image_modal");
   modal.style.display = "block"; 
   document.getElementById("backdrop").style.display = "block";

   modal_header = 
   '<img src="db_images/avatar.jpg" alt="tst avatar" width="100px"><br>CHOOSE AVATAR' + 
   '<span class="close cursor" onclick="closeImageModal()">&times;</span><br><div class="modal-content">';

   modal_content = '<div class="image_grid" id="imageGrid"></div>';
   modal.innerHTML = modal_header + modal_content;
   const imageGrid = document.getElementById("imageGrid");

   
//Fetch images from a php script
fetch("getImages.php")
  .then(response => response.json())
  .then(data => {
    console.log("SCRIPT.JS HAS LOADED");
    data.forEach((image, index) => {
        const imageDiv = document.createElement("div");
        const img = document.createElement("img");
        img.src = "db_images/" + image;

        img.onclick = function() {
            console.log("SCRIPT.JS HAS LOADED");
            fetch("set_avatar_cookie.php?avatar=" + encodeURIComponent(image))
            .then(response => response.text())
            .then(data => {
                document.getElementById("avatarimage").innerHTML = data;
            })
            .catch(error => console.error("Error: ", error));
        };
    imageDiv.appendChild(img);
    imageGrid.appendChild(imageDiv);    

    });
  })
  .catch(error => console.error("Error fetching image data:", error));

}
     //Image selecting for avatar
let showModalImages = () => {
   let modal = document.getElementById("image_modal");
   modal.style.display = "block"; 
   document.getElementById("backdrop").style.display = "block";

   modal_header = 
   '<img src="db_images/avatar.jpg" alt="tst avatar" width="100px"><br>CHOOSE AVATAR' + 
   '<span class="close cursor" onclick="closeImageModal()">&times;</span><br><div class="modal-content">';

   modal_content = '<div class="image_grid" id="imageGrid"></div>';
   modal.innerHTML = modal_header + modal_content;
   const imageGrid = document.getElementById("imageGrid");

   
//Fetch images from a php script
fetch("getImages.php")
  .then(response => response.json())
  .then(data => {
    console.log("SCRIPT.JS HAS LOADED");
    data.forEach((image, index) => {
        const imageDiv = document.createElement("div");
        const img = document.createElement("img");
        img.src = "db_images/" + image;

        img.onclick = function() {
            console.log("SCRIPT.JS HAS LOADED");
            fetch("set_avatar_cookie.php?avatar=" + encodeURIComponent(image))
            .then(response => response.text())
            .then(data => {
                document.getElementById("avatarimage").innerHTML = data;
            })
            .catch(error => console.error("Error: ", error));
        };
    imageDiv.appendChild(img);
    imageGrid.appendChild(imageDiv);    

    });
  })
  .catch(error => console.error("Error fetching image data:", error));

}

let closeImageModal = () => {
   let modal = document.getElementById("image_modal");
   modal.style.display = "none"; 
   document.getElementById("backdrop").style.display = "none";

}




  //Changing colour theme with cookie
  let showColourSettings = () => {
    document.getElementById("colour_settings_modal").style.display = "block";
    document.getElementById("backdrop").style.display = "block";

  }

  let closeColourSettings = () => {
    document.getElementById("colour_settings_modal").style.display = "none";
    document.getElementById("backdrop").style.display = "none";
  }

