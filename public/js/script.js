document.addEventListener('DOMContentLoaded', function() {
    const updateForm = document.getElementById('updateForm');
    if (updateForm) {
        const inputs = updateForm.querySelectorAll('input[name="surname"], input[name="name"], input[name="patronymic"], input[name="phone"]');
        const deleteBtn = document.getElementById('deleteBtn');
        
        const originalValues = {};
        inputs.forEach(input => {
            originalValues[input.name] = input.value;
        });

        function checkDeleteBtn() {
            let changed = false;
            inputs.forEach(input => {
                if (input.value !== originalValues[input.name]) {
                    changed = true;
                }
            });
            deleteBtn.disabled = changed;
        }

        inputs.forEach(input => {
            input.addEventListener('input', checkDeleteBtn);
        });

        deleteBtn.disabled = false;
    }
});