let todos = [
    'Belajar HTML', 
    'Belajar CSS', 
    'Belajar JavaScript'
];
function tambahTodo(tugas) {   
    todos.push(tugas);
    for (let i=0; i< todos.length; i++) {
    console.log(i+1 + '. ' + todos[i]);
};};

function hapusTodo(index) {
    todos.splice(index, 1)
    for (let i=0; i< todos.length; i++) {
    console.log(i+1 + '. ' + todos[i]);
};
};
hapusTodo(1)