let valueInput = null;
let selectRow;
function add() {
    let name = document.getElementById('name').value.trim();
    let course = document.getElementById('course').value.trim();
    let email = document.getElementById('email').value.trim();

    if (!name || !course || !email){
        alert('Fill The All Field');
    }
    else{ 
        let table = document.getElementById('studentTable').insertRow();

        table.insertCell(0).innerText = name;
        table.insertCell(1).innerText = course;
        table.insertCell(2).innerText = email;
        table.insertCell(3).innerHTML = `
            <button type="button" class="btn btn-secondary" onclick="edit(this)">Edit</button>
            <button type="button" class="btn btn-danger" onclick="deleteRow(this)">Delete</button>`
        clearField();
        setTimeout(function(){
            alert('Saved Successfully');
        },100);
    }
}
function clearField(){
    document.getElementById('name').value = '';
    document.getElementById('course').value = '';
    document.getElementById('email').value = '';
}
function deleteRow(button) {
    if (confirm('Are You Want To Delete This Record')){
        button.parentElement.parentElement.remove();
    }
}
function edit(button){
    selectRow = button.parentElement.parentElement;

    document.getElementById('name').value = selectRow.cells[0].innerText; 
    document.getElementById('course').value = selectRow.cells[1].innerText;
    document.getElementById('email').value = selectRow.cells[2].innerText;
}
function update(){
    if (selectRow) {
        selectRow.cells[0].innerText = document.getElementById('name').value;
        selectRow.cells[1].innerText = document.getElementById('course').value;
        selectRow.cells[2].innerText = document.getElementById('email').value;
        selectRow = null;
        clearField();
    } else {
        alert('Select Student To Edit')
    }
}
