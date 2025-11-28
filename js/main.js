import { getParkData, getParkInfoLinks } from "./parkService.mjs";
import { setHeaderFooter } from "./setHeaderFooter.mjs";
import { mediaCardTemplate } from "./templates.mjs";

class Card {
  constructor(description, image, link, name){
    this.description = description;
    this.image = image;
    this.link = link;
    this.name = name;
  } 
}

const card1 = new Card("Helping you save on your Puritan look. The plain look that will have all the Janes looking your way this winter. ", "./images/bucket.jpg", "index.html", "Buckle Hat Black Friday Deals");
const card2 = new Card("Following a Sunday afternoon argument in regard to John Calvin's preferred breakfast cereal, concepts for 6 new colonies have been laid out. These include Connecticut, New Hampshire, Rhode Island, West Virginia, East Virginia, and a place to put all the Californians. \"How can it be called Rhode Island if it's not an island?\" says an idiotic bystander. ", "./images/map.webp", "index.html", "6 New Colonies?");
const card3 = new Card("As is typical, she is now required to wear a Scarlet 'I' at all times. The I, in this case, stands for Insider. It has also been used for Insurance Fraud, Identity Theft, and Illegal Dumping. Some say we need to invent new letters for more diverse punishments...", "./images/pilgrims.png", "index.html", "Local Woman Found Guilty of Insider Trading");

const cards = [card1, card2, card3]

const parkData = getParkData();

const parkInfoLinks = getParkInfoLinks();

function setHeaderInfo(data) {
  const disclaimer = document.querySelector(".disclaimer > a");
  disclaimer.href = data.url;
  disclaimer.innerHTML = "";
  document.querySelector("head > title").textContent = "Plymouth";
  document.querySelector(".hero-banner > img").src = "./images/Mayflower.webp";
}

setHeaderInfo(parkData);
setHeaderFooter(parkData);


function setIntroInfo(data) {
  const name = document.querySelector(".intro .name");
  const desc = document.querySelector(".intro .desc");
  name.textContent = "Happy Thanksgiving!";
  desc.textContent= "What's Thanksgiving? A new holiday where we give thanks. After we had dinner with the Indians, we liked their cooking so much more than what we had back in England we decided we'd do it same time next year. It is to be a day filled with noble traditions, like ruining food with cranberry sauce, watching celebrities lip sync on parade floats, and the Lions losing on FOX. Unfortunately it seems that some of the Wampanoag were already listening to Christmas music, so our treaty may be short-lived";

}

setIntroInfo(parkData);




function setInfoInfo(data){
  const mediaCard = document.querySelector(".info");
  for (let i = 0; i < cards.length; i++){
      mediaCard.innerHTML += mediaCardTemplate(cards[i]);
      console.log(cards[i]);
  }
}

setInfoInfo(parkInfoLinks);

