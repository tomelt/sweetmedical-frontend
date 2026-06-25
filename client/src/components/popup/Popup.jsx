import "./Popup.css"

const Popup = ({
    open,
    title = "¿Estás seguro?",
    message,
    confirmText = "Confirmar",
    cancelText = "Cancelar",
    onConfirm,
    onCancel,
}) => {
    if (!open) return null        

    return (
        <div className="popup-overlay" onClick={onCancel}>
            <div className="popup-box" onClick={e => e.stopPropagation()}>
                <h3 className="popup-title">{title}</h3>
                <p className="popup-message">{message}</p>
                <div className="popup-actions">
                    <button className="popup-btn popup-btn--cancel" onClick={onCancel}>
                        {cancelText}
                    </button>
                    <button className="popup-btn popup-btn--confirm" onClick={onConfirm}>
                        {confirmText}
                    </button>
                </div>
            </div>
        </div>
    )
}

export default Popup;