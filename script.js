const form = document.getElementById('songRequests');

const printSong = (event) => {
  // Get the name of the requester
  let name = document.getElementById('name').value;
  let song = document.getElementById('song').value;
  let artist = document.getElementById('artist').value;
  let passphrase = document.getElementById('passphrase').value;
  let date = document.getElementById('date').value;
  const practice = document.querySelector('.optional');
  if (passphrase === "narwhals777") {
    for (let i = 0; i < 3; i++) {
      const p = document.createElement('p');
      p.textContent = `${name} has requested "${song}" by ${artist}`;
      practice.appendChild(p);
    }
  } else {
    const p = document.createElement('p');
    p.textContent = `${name} has requested "${song}" by ${artist}`;
    practice.appendChild(p);
  }
  // Print the name
  console.log(name + " " + song + " " + artist);

  // Prevent default behavior
  event.preventDefault();
}

form.addEventListener('submit', printSong);