function getMailingAddress(addresses) {
  const mailing = addresses.find((address) => address.type === "Mailing");
  return mailing;
}

function getVoicePhone(phoneNumbers){
  const voice = phoneNumbers.find((phoneNumber) => phoneNumber.type === "Voice");
  return voice.phoneNumber;
}



function footerInfoTemplate(info){
  const mailing = getMailingAddress(info.addresses);
  const voice = getVoicePhone(info.contacts.phoneNumbers)
  
  return `<section class="contact">
  <h3>Contact Info</h3>
  <h4>Mailing Address:</h4>
  <div><p>Somewhere North of Virginia<p>
  <p>Plymouth, MA</p></div>
  <h4>Phone:</h4>
  <p>Not invented yet, thank goodness</p>
  </section>`;
}

function parkInfoTemplate(info) {
  return `<a href="/" class="hero-banner__title">Plymouth</a>
  <p class="hero-banner__subtitle">
    <span>One of America's Colonies</span>
    <span>MA</span>
  </p>`;
}

export function setHeaderFooter(data){
    document.querySelector("footer").innerHTML = footerInfoTemplate(data);

    document.querySelector(".hero-banner__content").innerHTML = parkInfoTemplate(data);
}