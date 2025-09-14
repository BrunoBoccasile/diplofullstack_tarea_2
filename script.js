const FORM_EVENT_COMPONENT =
{
    ELEMENTS:
    {
        FORM: document.querySelector("#form_evento"),
        INPUT_NOMBRE: document.querySelector("#input_nombre"),
        INPUT_EDAD: document.querySelector("#input_edad"),
        BUTTON_SUBMIT: document.querySelector("#button_submit"),
        FORM_STATUS: document.querySelector('#form-status')
    }
}

function handleSubmitForm (event){

    event.preventDefault();

    const nombre =  event.target.input_nombre.value;
    const edad =  event.target.input_edad.value;

    const form_status = {
        ok: false,
        message: null 
    }

    if(!nombre || !edad){
        form_status.ok = false
        form_status.message = 'Por favor, rellene ambos campos del formulario.' 
    }
    else if(edad >= 18){
        form_status.ok = true
        form_status.message = `Bienvenido, ${nombre}, tienes acceso al evento.`
    }
    else{
        form_status.ok = false
        form_status.message = `Lo sentimos, ${nombre}, debes ser mayor de edad.`

        event.target.reset()
    }

    if(form_status.ok){
        FORM_EVENT_COMPONENT.ELEMENTS.FORM_STATUS.classList.add('success')
        FORM_EVENT_COMPONENT.ELEMENTS.FORM_STATUS.classList.remove('error')
    }
    else{
        FORM_EVENT_COMPONENT.ELEMENTS.FORM_STATUS.classList.add('error')
        FORM_EVENT_COMPONENT.ELEMENTS.FORM_STATUS.classList.remove('success')
    }
    FORM_EVENT_COMPONENT.ELEMENTS.FORM_STATUS.innerText = form_status.message
}


FORM_EVENT_COMPONENT.ELEMENTS.FORM.addEventListener(
    'submit',
    handleSubmitForm
)