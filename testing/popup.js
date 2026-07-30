$(function(){
    $('#name').keyup(function(){
        $('#greet').text('hiii '+ $('#name ').val()+ ':3')
    })
})