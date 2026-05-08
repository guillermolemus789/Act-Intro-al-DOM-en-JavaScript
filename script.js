const form = document.getElementById('comment-form');
const input = document.getElementById('comment-input');
const commentsList = document.getElementById('comments-list');


form.addEventListener('submit', function(evento) {
    
    evento.preventDefault();

    
    const text = input.value.trim();
    if (text === '') return;


    const commentDiv = document.createElement('div');
    commentDiv.classList.add('comment');

    const commentText = document.createElement('p');
    commentText.textContent = text;


    const dateSpan = document.createElement('small');
    const ahora = new Date();
    dateSpan.textContent = ahora.toLocaleString(); 


    const deleteBtn = document.createElement('button');
    deleteBtn.textContent = 'Eliminar';
    deleteBtn.classList.add('delete-btn');
    
   
    deleteBtn.addEventListener('click', function() {
        commentDiv.remove(); 
    });

   
    commentDiv.appendChild(commentText);
    commentDiv.appendChild(dateSpan);
    commentDiv.appendChild(deleteBtn);


    commentsList.appendChild(commentDiv);

   
    input.value = '';
});