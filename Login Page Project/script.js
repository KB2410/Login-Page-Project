<script>
// filepath: /Users/kartikbotre/Web Devlopment/Forms - Lets Learn it /index.html
document.getElementById('courseForm').onsubmit = function (e) {
    e.preventDefault();
    document.getElementById('successMsg').style.display = 'block';
    // Remove reset and timeout to keep the message visible
}
</script>