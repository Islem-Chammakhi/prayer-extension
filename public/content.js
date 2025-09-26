// // content.js
// console.log("Content script loaded ✅");

// // Essai d’obtenir la localisation
// navigator.geolocation.getCurrentPosition(
//   (pos) => {
//     console.log("Latitude:", pos.coords.latitude);
//     console.log("Longitude:", pos.coords.longitude);

//     // Envoi la position au background
//     chrome.runtime.sendMessage({
//       type: "location",
//       lat: pos.coords.latitude,
//       lon: pos.coords.longitude,
//     });
//   },
//   (err) => {
//     console.error("Erreur localisation:", err);
//   }
// );
