import BooleanSetting from "../../components/boolean-setting/boolean-setting.jsx";
import {FormattedMessage} from 'react-intl';
import React from 'react';

export default (class extends BooleanSetting {
    getPrimary() {
        return (<FormattedMessage
            defaultMessage="Disable Dragging in Editor"
            id="pm.editorSettings.disableEditorDrag.primary"
        />)
    }

    getHelp() {
        return (<FormattedMessage
            defaultMessage="Stops dragging non-draggable sprites on the stage in the editor."
            id="pm.editorSettings.disableEditorDrag.help"
        />)
    }
});