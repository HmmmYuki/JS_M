const fetchResponsePromise = fetch("http://192.168.65.193/test.json", { method: 'GET' });

const PromiseJson = fetchResponsePromise.then(response => {
  if (!response.ok) throw new Error("HTTP " + response.status);
  return response.json();
});

const ResponsePromise = PromiseJson.then(response2 => {
  console.log(JSON.stringify(response2));
  document.getElementById("resultat").textContent = JSON.stringify(response2);
});

ResponsePromise.catch(error => {
  console.log("Erreur : " + error);
  document.getElementById("resultat").textContent = "Erreur : " + error;
});
