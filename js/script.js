const hargaDiamond = {
    "86": 20000,
    "172": 38000,
    "257": 56000,
    "344": 74000,
    "514": 110000
};

function updateHarga() {
    const select = document.getElementById("diamond");
    const harga = document.getElementById("harga");

    const value = select.value;

    if (value === "") {
        harga.innerHTML = "-";
    } else {
        harga.innerHTML = "Rp " + hargaDiamond[value].toLocaleString("id-ID");
    }
}
function checkout() {
    const userid = document.getElementById("userid").value;
    const server = document.getElementById("server").value;
    const diamond = document.getElementById("diamond").value;
    const harga = hargaDiamond[diamond].toLocaleString("id-ID");

    localStorage.setItem("userid", userid);
    localStorage.setItem("server", server);
    localStorage.setItem("diamond", diamond);
    localStorage.setItem("harga", harga);

    window.location.href = "checkout.html";
}
