//DOM
window.onload = function () {
getMusHomeInfofromDb();
choiceMus();

};



function printMusProfileInfo(musicians) {
    return `
    
<div id="x" class="container-fluid">
<button type="submit" id="teste">Teste</button>
    <div class="row">
        <div class="col-12 mt-3">
            <div class="card">
                <div class="card-horizontal">
                    <div class="img-square-wrapper">
                        <img class="card-img" src="${musicians.photo}" alt="Card image cap">
                    </div>
                    <div class="card-body">
                        <h4 class="card-title">${musicians.name}</h4>
                        <p class="card-text">Estilos: ${musicians.genres}</p>
                    </div>
                </div>
                <div class="card-footer">
                <i class="fas fa-dollar-sign"></i>
                    <small class="text-muted">Média cachê:  ${musicians.cost}</small>
                    
                </div>
            </div>
        </div>
    </div>
</div>`
}

//home

function getMusHomeInfofromDb() {

    database.ref('users_musicians/').once('value')
        .then(function (snapshot) {
            searchMus(snapshot);

        });
}

function searchMus(snapshot) {

    snapshot.forEach(function (childSnapshot) {
        let musicians = childSnapshot.val();
        const div = document.createElement('div');
        div.innerHTML = printMusProfileInfo(musicians);
        document.getElementById('mus-home').appendChild(div);

        printMusProfileInfo(musicians);
    });
}

// filter

// chamada para API
function choiceMus() {
    var el = document.getElementById("teste"); 
    el.addEventListener("click", function(){
        console.log('oi')
    }); 

}

const Cronofy = require('cronofy');
const user = "mus07"

const client = new Cronofy({
    access_token: 'AhMoYR5oMOuLNhRrnau8GzKE_6TguMau',
});

const options = {
    tzid: 'Etc/UTC'
};

// Criar um filter para trazer apenas eventos 
// iguais a const user
client.readEvents(options)
    .then(function (response) {
        const events = response.events;
        // console.log(events)
        // console.log(events.indexOf('mus07'))
        const deu = events.filter((element) => element.organizer.display_name === user)


        // console.log(events[0].organizer.display_name)
        console.log(deu)

    })

