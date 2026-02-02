import React, { useState, useEffect, useRef, forwardRef, useImperativeHandle } from 'react';
import ReactDOM from 'react-dom/client';
import SterLabel from './SterLabel';
import { glbHTMLInjectionFound, glbMandatoryValid, showAlert, glbValidSpecialCharacters, glbGetLanguageJSON, glbGetLocalStorage, glbViewDisabledControl, glbScreenLoader, glbScreenLoaderPreview as setisLoading, } from '../../Helpers/GlobalFunctions';
import { TextBoxComponent } from '@syncfusion/ej2-react-inputs';
import { glbSmartActionmethod } from '../../Helpers/SmartAction';
import { DialogComponent } from "@syncfusion/ej2-react-popups";
import { ColorPickerComponent } from '@syncfusion/ej2-react-inputs';
import SterIcon from '../SterProperty/SterIcon';
import PgeWorkFlow from '../../Components/Pages/Documents/WorkFlow';
import SterRecurrence from './SterRecurrence';
import OreImportData from '../../oredesign/oreimportdata';
import SterRuleGenerator from './SterRuleGenerator';
const SterInputText = forwardRef((props, ref) => {
    const refCurrentElement = useRef();
    const refParentDivElement = useRef();
    const refSpclInpBtn = useRef();
    const refRecurrence = useRef();
    let refCustomWorkflow = useRef();
    let refMultiLangDialog = useRef();
    let refMultiLangControls = useRef([]);
    let refMultiLangData = useRef([]);
    let refSaveMultiLangVal = useRef([]);
    const refBactchNoValue = useRef("");
    const refColorPalate = useRef([]);
    const refSterLabel = useRef();
    const refelementToBeRendered = useRef({});
    const [custom, setCustom] = useState(props.custom);
    let fontStyle = "";
    let lbneedeventonchecheck = true;
    let lbneedformulaonchangecheck = true;
    let lbneedonloadonblurcheck = true;
    let lbneedHandleValidation = true;
    if (props.custom.style !== undefined && props.custom.style !== null && props.custom.style !== "") {
        let FontJson = props.custom.style;
        if (typeof (props.custom.style) === "string") {
            FontJson = JSON.parse(FontJson)
        }
        fontStyle = "";
        if (FontJson.fontFamily !== undefined && FontJson.fontFamily !== null && FontJson.fontFamily !== "") {
            fontStyle = FontJson.fontFamily;
        }
    }
    if (props.custom.smartaction !== undefined && props.custom.smartaction !== null && props.custom.smartaction !== '') {
        let losmartvalue = JSON.parse(props.custom.smartaction)
        props.custom.value = glbSmartActionmethod(losmartvalue);
    }
    if (props.custom.ctrleventtype && props.custom.ctrleventtype === "Grid") {
        props.custom.uniqueid = props.custom.rowunicid
    }
    if (props.custom !== undefined && props.custom.hasOwnProperty('customstyle')) {
        props.custom['style'] = props.custom.customstyle;
    }
    useImperativeHandle(ref, () => refCurrentElement.current);
    function fnlSetCtrlProperty(psproperty, psvalue) {//oredynamicv2 changes
        if (psproperty === "disabled") {
            psvalue = psvalue === true || psvalue === "true" ? true : false;
            refCurrentElement.current.enabled = !(eval(psvalue));
            props.custom.disabled = psvalue;
            glbViewDisabledControl(refParentDivElement.current, props.custom)
            if (props.custom && (props.custom.splinput === "Recurrence" || props.custom.splinput === "Color") && refSpclInpBtn.current && psvalue !== "" && psvalue !== null && psvalue !== undefined) {
                refSpclInpBtn.current.disabled = eval(psvalue);
                setCustom(prevCustom => ({
                    ...prevCustom,
                    disabled: props.custom.disabled === true ? true : false
                }));
            }
        }
        else if (psproperty === "hide") {
            if (psvalue === "true" || psvalue === true) {
                props.custom.hide = true;
                refParentDivElement.current.classList.add('d-none')
            }
            else {
                props.custom.hide = false;
                refParentDivElement.current.classList.remove('d-none');
            }
        }
        else if (psproperty === "required") {
            if (psvalue === "true" || psvalue === true) {
                props.custom.required = true;
            }
            else {
                props.custom.required = false;
            }
            setCustom(prevCustom => ({
                ...prevCustom,
                required: props.custom.required === true ? true : false
            }));
            fnlValidate("");
            // fnlLoadLabel();
        }
        else if (psproperty === "nooflines") {
            if (props.custom.multiline == true) {
                //refCurrentElement.current.addAttributes({ props.custom.nooflines: psvalue})
                refCurrentElement.current.addAttributes({ rows: psvalue })
            }
            // if(props.custom.defaultvalue!=='')
            // {
            //     refCurrentElement.current.value=props.custom.defaultvalue;
            // }
        }
        else if (psproperty === "caption") {
            // if (refSterLabel.current !== undefined && refSterLabel.current !== null) {
            //     refSterLabel.current.fnlSetCtrlProperty("value", psvalue);
            // }
            refCurrentElement.current.querySelector(".lblcaption").innerText = psvalue;
            refCurrentElement.current.querySelector(".lblcaption").title = psvalue;
        }
        else if (psproperty === "value") {
            if (props.custom.multilang !== undefined && props.custom.multilang === true) {
                let lsvalues = psvalue !== null && psvalue !== '' && psvalue.includes('[') ? JSON.parse(psvalue) : psvalue;
                refSaveMultiLangVal.current = lsvalues;
                // let lsDeflang = glbGetLocalStorage("deflang");
                let lsDeflang = "";
                let loUserconfig = glbGetLocalStorage('ssUserConfig');
                let loLanguData = glbGetLanguageJSON();
                let lsApplang = glbGetLocalStorage("applang");
                if (loUserconfig !== undefined && loUserconfig !== null && loUserconfig !== "") {
                    lsDeflang = loUserconfig.defvalues.language;
                }
                if ((refSaveMultiLangVal.current === null || refSaveMultiLangVal.current === undefined) && lsApplang !== null && lsApplang !== '') {
                    let loSplitApplang = lsApplang.split(',');
                    if (loSplitApplang.length > 0 && loLanguData.length > 0) {
                        let loAppliLang = loLanguData.filter((obj1) => loSplitApplang.some((obj2) => obj2 === obj1.code));
                        // refSaveMultiLangVal.current = loAppliLang;
                        let loResult = [];
                        for (let i = 0; i < loAppliLang.length; i++) {
                            let lsobj = {};
                            let lsCode = loAppliLang[i].code;
                            let lsValue = "";
                            lsobj[`${lsCode}`] = `${lsValue}`;
                            loResult.push(lsobj);
                        }
                        refSaveMultiLangVal.current = loResult;
                    }
                }
                if (lsvalues !== null && lsvalues !== undefined && lsvalues.length > 0 && typeof (lsvalues) === 'object') {
                    lsvalues.forEach((item) => {
                        let key = Object.keys(item)[0];
                        if (key === lsDeflang) {
                            if (item[key] === null || item[key] === undefined) {
                                item[key] = "";
                            }
                            refCurrentElement.current.value = item[key];
                            props.custom.value = item[key];
                            // setpropsvalue(item[key]);
                        }
                    })
                } else {
                    //Old enteries appliable multilangue
                    if (psvalue === null || psvalue === undefined) {
                        psvalue = "";
                    }
                    refCurrentElement.current.value = psvalue;
                    props.custom.value = psvalue;
                    // setpropsvalue(psvalue);
                }
            } else {
                if (psvalue === undefined || psvalue === null) {
                    psvalue = "";
                }
                refCurrentElement.current.value = psvalue;
                props.custom.value = psvalue;
                // setpropsvalue(psvalue);
                if (props.custom.ctrleventtype === "Grid") {
                    fnlValidate("");
                }
                else {
                    //setpropserrormsg('');
                    refColorPalate.current['colorspan_p'].classList.remove("sync-e-error");
                }
                if (props.custom.fnlUpdateModelValue !== undefined) {
                    props.custom.fnlUpdateModelValue(props.custom, props.custom.value);
                }
                if (lbneedeventonchecheck === true && (props.custom.ctrleventtype === "Grid" || (props.custom.value !== undefined && props.custom.value !== null && props.custom.value !== ""))) {
                    if (props.custom.events !== "" && props.custom.events !== null && props.custom.events !== undefined) {
                        props.custom.fnlHandleEvent(props.custom, "onChange", psvalue);
                    }
                }
                if (lbneedformulaonchangecheck === true && props.custom.fnlOnChange !== undefined && ((props.custom.formula !== undefined && props.custom.formula !== ""))) {
                    props.custom.fnlOnChange(props.custom.id, props.custom, props.custom.value);
                }
            }
        }
        else if (psproperty === "multiline") {
            refCurrentElement.current.multiline = psvalue === 'true' || psvalue === true ? true : false;
            props.custom.multiline = psvalue;
        }
        else if (psproperty === "autoResizing") {
            props.custom.autoResizing = psvalue;
        }
        else if (psproperty === "validation") {
            props.custom.validation = psvalue;
        } else if (psproperty === "placeholder") {
            props.custom.placeholder = psvalue;
            refCurrentElement.current.placeholder = psvalue;
        }
    }
    function fnlGetCtrlProperty(psproperty) {//oredynamicv2 changes
        if (psproperty === "value") {
            if (props.custom.multilang !== undefined && props.custom.multilang === true) {
                let loResult = refSaveMultiLangVal.current;
                let lsDeflang = glbGetLocalStorage("deflang");
                let loobj = {};
                loobj[`${lsDeflang}`] = `${refCurrentElement.current[psproperty]}`;
                if (loResult.length > 0) {
                    // let loFilter = loResult.filter(e => e.code === loobj[lsDeflang]);
                    // if (loFilter.length > 0) {
                    //     loResult[0][lsDeflang] = refCurrentElement.current[psproperty];
                    // } else {
                    //     loResult.push(loobj);
                    // }
                    let lsisexists = loResult.find(item => lsDeflang in item);
                    if (lsisexists) {
                        lsisexists[lsDeflang] = refCurrentElement.current[psproperty];
                    }
                    else {
                        loResult.push(loobj);
                    }
                } else {
                    loResult.push(loobj);
                }
                loResult = JSON.stringify(loResult);
                return loResult;
            } else {
                let lsvalue = refCurrentElement.current[psproperty];
                if (props.custom.textTransform === "UpperCase" && typeof (lsvalue) === "string") {
                    lsvalue = lsvalue.toUpperCase();
                }
                if (props.custom.textTransform === "LowerCase" && typeof (lsvalue) === "string") {
                    lsvalue = lsvalue.toLowerCase();
                }
                return lsvalue;
            }
        }
        if (psproperty === "batchno") {
            return refBactchNoValue.current;
        }
        if (psproperty === "props") {
            return props.custom;
        }
        return "";
    }
    // const [propsvalue, setpropsvalue] = useState(props.custom.value);
    // const [propsstatechange, setpropsstatechange] = useState(false);
    // const [propserrormsg, setpropserrormsg] = useState('');
    // const refValidationError = useRef();
    useEffect(() => {
        // setpropsvalue(props.custom.value);
        fnlSetCtrlProperty("nooflines", props.custom.nooflines)
        if (props.custom.fnlUpdateModelValue !== undefined) {
            props.custom.fnlUpdateModelValue(props.custom, props.custom.value, "onLoad");
        }
        fnltextallignment();
        fnlColorPalateEdit();
        fnlCallonblur();
        glbViewDisabledControl(refParentDivElement.current, props.custom)
        // fnlLoadLabel();
        if ((props.custom.isFocusIn === true || props.custom.isFocusIn === "true") && refCurrentElement.current && refCurrentElement.current.focusIn !== undefined && refCurrentElement.current.focusIn !== null && refCurrentElement.current.focusIn !== "") {
            refCurrentElement.current.focusIn();
        }
        if (props.custom.showinpopup && props.custom.fnlCallBackAfterRender) {
            props.custom.fnlCallBackAfterRender(props.custom);
        }
        fnlonControlRendered("onload");
    }, [props.custom.nooflines]);

    async function fnlonControlRendered(pstype) {
        try {
            let lodata = {};
            lodata.value = props.custom.value;
            lodata.currentref = refCurrentElement.current;
            lodata.type = pstype;
            lodata.props = props.custom;
            if (props.custom.fnlonControlRendered !== undefined) {
                props.custom.fnlonControlRendered(lodata);
            }
        } catch (error) {

        }
    }

    const fnltextallignment = () => {
        try {
            if (props.custom.textalign && props.custom.textalign === 'Right' || props.custom.textalign === 'right') {
                // refCurrentElement.current.element.style.textAlignLast = 'end';
                // refCurrentElement.current.element.style.paddingRight = "5px";
                // element changed to respectiveElement, because when multiline is true the text align not affected 
                refCurrentElement.current.respectiveElement.style.paddingRight = "5px";
                refCurrentElement.current.respectiveElement.style.textAlignLast = 'end';
            } else {
                // refCurrentElement.current.element.style.textAlignLast = 'start';
                // element changed to respectiveElement, because when multiline is true the text align not affected 
                refCurrentElement.current.respectiveElement.style.textAlignLast = 'start';
            }
        } catch (error) {

        }
    }
    const fnlCallonblur = () => {
        if (lbneedonloadonblurcheck === true && props.custom.value !== null && props.custom.value !== "" && props.custom.value !== undefined) {
            fnlonBlur({ target: { value: props.custom.value }, value: props.custom.value })
        }
    }
    function fnlColorPalateEdit() {
        try {
            if (props.custom.alwsplinput === true && props.custom.splinput === 'Color' && props.custom.hasOwnProperty('colorcode') && typeof props.custom.colorcode === 'string' && props.custom.colorcode !== '') {
                if (refColorPalate.current['colorpicker'] !== undefined && refColorPalate.current['colorpicker'] !== null && refColorPalate.current['colorpicker'] !== '') {
                    let lsvalue = props.custom.colorcode;
                    refCurrentElement.current.value = lsvalue;
                    refCurrentElement.current.element.style.color = lsvalue;
                    refCurrentElement.current.refresh();
                }

            }

        }
        catch (err) {
            console.log(String(err))
        }
    }
    function onValueChange(e, pnvalue) {
        let lbcontainshtml = glbHTMLInjectionFound(e.value);
        if (lbcontainshtml) {
            // setpropserrormsg('Input values should not contain the HTML tags');
            refColorPalate.current['colorspan_p'].classList.add("sync-e-error");
            // setpropsvalue('');
            return false;
        }
        else {
            if (pnvalue) {
                // setpropsvalue(pnvalue);
                fnlValidate('', pnvalue);
            }
            else {
                // setpropsvalue(e.value);
            }
            if (props.custom.fnlOnChange !== undefined && ((props.custom.formula !== undefined && props.custom.formula !== ""))) {
                props.custom.fnlOnChange(props.custom.id, props.custom, e.value);
            }
            if (props.custom.fnlUpdateModelValue !== undefined) {
                props.custom.fnlUpdateModelValue(props.custom, refCurrentElement.current.value, "onChange");
            }
            if (props.custom.events !== "" && props.custom.events !== undefined && props.custom.events !== null && (typeof props.custom.events !== "object" || (typeof props.custom.events === "object" && Object.keys(props.custom.events).length > 0))) {
                if (props.custom.fnlHandleEvent !== undefined) {
                    props.custom.fnlHandleEvent(props.custom, "onChange");
                }
            }
            else {
                if (props.custom.hasOwnProperty('onEventCall') && props.custom.onEventCall instanceof Function) {
                    props.custom.onEventCall(props.custom.id, 'onChange', e.value);
                }
            }
        }
    }
    function fnlonBlur(e) {
        let lbcontainshtml = glbHTMLInjectionFound(e.target.value);
        if (props.custom.ishtmlcon === undefined || props.custom.ishtmlcon === null || props.custom.ishtmlcon === "" || props.custom.ishtmlcon === false) {
            if (lbcontainshtml) {
                // setpropserrormsg('Input values should not contain the HTML tags');
                refColorPalate.current['colorspan_p'].classList.add("sync-e-error");
                // setpropsvalue('');
                return false;
            } else {
                let psprops = props.custom;
                psprops.value = e.target.value;
                if (props.custom.fnlCalcFormula !== undefined) {
                    props.custom.fnlCalcFormula(psprops);
                }
                fnlValidate('', e.target.value);
            }
        }
        else {
            let psprops = props.custom;
            psprops.value = e.target.value;
            if (props.custom.fnlCalcFormula !== undefined) {
                props.custom.fnlCalcFormula(psprops);
            }
            fnlValidate('', e.target.value);
        }


        if (props.custom.fnlOnChange !== undefined && ((props.custom.formula !== undefined && props.custom.formula !== ""))) {
            props.custom.fnlOnChange(props.custom.id, props.custom, e.target.value);
        }
        if (props.custom.fnlUpdateModelValue !== undefined) {
            props.custom.fnlUpdateModelValue(props.custom, e.target.value, "onChange");
        }
        // Added By UI455
        if (props.custom.events !== "" && props.custom.events !== undefined && props.custom.events !== null && (typeof props.custom.events !== "object" || (typeof props.custom.events === "object" && Object.keys(props.custom.events).length > 0))) {
            if (props.custom.fnlHandleEvent !== undefined) {
                props.custom.fnlHandleEvent(props.custom, "onChange");
            }
        }
        else {
            //Added by ORE049 For error throwing in console the oneventcall null value 24/jan/25
            if (props.custom.hasOwnProperty('onEventCall') && typeof props.custom.onEventCall === 'function') {
                props.custom.onEventCall(props.custom.id, 'onChange', e.target.value);
            }
            //---------
        }

        if (lbneedHandleValidation === true && props.custom.validimmediate === true && typeof props.custom.validation === "string" && props.custom.validation !== "") {
            if (props.custom.hasOwnProperty("handleValidation")) {
                props.custom.handleValidation()
            }
        }
    }
    function fnlValidate(psMessage, pnValue) {
        let lnvalue = "";
        if (refCurrentElement.current !== undefined && refCurrentElement.current !== null) {
            lnvalue = refCurrentElement.current.value;
        }
        if (pnValue !== undefined) {
            lnvalue = pnValue;
        }
        if (typeof lnvalue === "string") {
            lnvalue = lnvalue.trim();
        }
        let lserrormsg = "", lsvalidtype = "mandatory";
        let lnvalidsuccess = glbMandatoryValid(lnvalue, props.custom);
        if (lnvalidsuccess === false) {
            if (psMessage === "") {
                if (props.custom.fldtype === "Grid") {
                    lserrormsg = 'Please Enter ' + props.custom.ctrlcaption;
                } else if (props.custom.fldtype === undefined && props.custom.caption === '' && props.custom.valmsg !== '') {
                    lserrormsg = 'Please Enter ' + props.custom.valmsg;;
                } else {
                    lserrormsg = 'Validation failure for ' + props.custom.caption;
                }
            }
            else {
                lserrormsg = psMessage;
            }
        }
        else if (glbHTMLInjectionFound(lnvalue) && props.custom.ishtmlcon !== true) {
            lserrormsg = props.custom.caption + ' should not contain the HTML tags';
            // setpropsvalue('');
        }// Alpha Numeric verification
        else if (props.custom.ispreview === true && props.custom.multiline !== true && props.custom.alwsplchar !== true && props.custom.alwsplchar !== "true" && lnvalue !== null && lnvalue !== undefined && lnvalue !== "") {
            if (glbValidSpecialCharacters(lnvalue)) {
                lserrormsg = props.custom.caption + ' should not contain the Special Characters';
            }
        }
        else {
            if (lnvalue !== null && lnvalue !== undefined && props.custom.maxlength !== undefined && props.custom.maxlength !== null && props.custom.maxlength !== "" && lnvalue.length > props.custom.maxlength) {
                lserrormsg = 'Maximum characters ' + props.custom.maxlength + ' exceeds';
                //maxlength not working
                showAlert('Maximum characters ' + props.custom.maxlength + ' exceeds', 'error')
                //
                // lnvalidsuccess = false;
                lnvalidsuccess = { status: false, code: 'maxlength', message: props.custom.caption + ' -  Maximum characters ' + props.custom.maxlength + ' exceeds' }
                return lnvalidsuccess;
            }
            else {
                lserrormsg = '';
            }
        }
        // setpropserrormsg(lserrormsg);
        if (lserrormsg === "") {
            refColorPalate.current['colorspan_p'].classList.remove("sync-e-error");
        }
        else {
            refColorPalate.current['colorspan_p'].classList.add("sync-e-error");
        }
        if (props.custom.validconfirm === true) {
            lnvalidsuccess = { type: lsvalidtype, status: lnvalidsuccess, message: lserrormsg, ctrlinfo: props.custom }
        }
        return lnvalidsuccess;
    }
    function fnlOnChange(e) {
        // setpropsvalue(e.value);
        if (props.custom.multiline === true) {
            onValueChange(e, e.value);
            fnlValidate('', e.value)
        }
    }
    // //
    // if(props.custom.ispreview!==true && props.custom.hasOwnProperty('defaultvalue'))
    // {
    //     if(props.custom.defaultvalue!==''&& props.custom.defaultvalue!==null )
    //     {
    //         props.custom.value=props.custom.defaultvalue;
    //     }
    // }
    // //-----
    const onInput = () => {
        if (props.custom.multiline === true && props.custom.autoResizing === true) {
            refCurrentElement.current.respectiveElement.style.height = "auto";
            refCurrentElement.current.respectiveElement.style.height = (refCurrentElement.current.respectiveElement.scrollHeight) + "px";
        }
    }
    const fnlonKeyDown = (e) => {
        if (props.custom.events !== "" && props.custom.events !== undefined && props.custom.events !== null && (typeof props.custom.events !== "object" || (typeof props.custom.events === "object" && Object.keys(props.custom.events).length > 0))) {
            if (props.custom.fnlHandleEvent !== undefined) {
                props.custom.fnlHandleEvent(props.custom, "onKeyDown", undefined, undefined, e);
            }
        }
    }
    const onCreate = () => {
        if (refCurrentElement.current) {
            if (props.custom.multiline === true && props.custom.autoResizing === true) {
                refCurrentElement.current.respectiveElement.style.height = "auto";
                if (props.custom.hide !== true) {
                    refCurrentElement.current.respectiveElement.style.height = (refCurrentElement.current.respectiveElement.scrollHeight) + "px";
                }
                // above line was Commented for when the control is hidden by default on render — its height is set to 0px.
                // edit - 28-AUG-25 - the hide conition added for the text showing scroll option instead of text length based height  
                // Ticket Ref - GKNM - 14 - Common Area Complaint Text area auto resize not working in View Mode , in add mode its working properly
            }
            if (props.custom.textTransform === "UpperCase") {
                refCurrentElement.current.respectiveElement.style.textTransform = "uppercase";
            }
            if (props.custom.textTransform === "LowerCase") {
                refCurrentElement.current.respectiveElement.style.textTransform = "lowercase";
            }
        }
    }
    function TempSterLabel(data) {
        return (
            (props.custom.fldtype !== "dashboard") ?
                <React.Fragment>
                    {/* <i className={props.custom.required === true ? "fad fa-scrubber" : ""} style={props.custom.required === true ? { color: 'red', fontSize: "9px" } : {}}></i> */}
                    <label datablock={'db-block'} className={(props.custom.fldtype) === "Grid" ? "c-mandatory" : ""}
                        // style={props.custom.required === true ? { marginLeft: "5px" } : {}}
                        style={props.custom.style !== "" && props.custom.style !== null && props.custom.style != undefined ? JSON.parse(props.custom.style) : {}}
                    ><span className={`lblcaption ore-language-new ${props.custom.required === true ? "text-danger" : ""} `} title={props.custom.caption}>{props.custom.caption}</span> <span title='Mandatory' className={props.custom.required === true ? (props.custom.fldtype) === "Grid" ? "c-mandatory-span" : "c-error" : ""} style={props.custom.required === true ? { color: 'red', fontSize: "13px" } : {}}>{props.custom.required === true ? <React.Fragment>*</React.Fragment > : null}</span>
                        <span title="Help Document" type="button" className={`btn fs-11 p-0 dropdown-toggle hide-arrow ms-1 ${typeof props.custom.helpdoc === "string" && props.custom.helpdoc !== "" ? "" : "d-none"}`} onClick={() => props.custom.tooltipdet({ helpdoc: props.custom.helpdoc })}>
                            <i className="far fa-info-circle"></i>
                        </span>
                    </label>
                </React.Fragment > : null

        )
    }
    function fnDataUpdateValue(pnvalue) {
        refBactchNoValue.current = pnvalue;
        if (refCurrentElement.current !== undefined && refCurrentElement.current !== null && refCurrentElement.current !== "") {
            refCurrentElement.current["batchno"] = pnvalue;
        }
    }
    function DialogLoader() {
        try {
            switch (props.custom.splinput) {
                case "Language":
                    return (
                        <div>
                            {fnLoadMultiLanguage()}
                        </div>

                    )
                case "Recurrence":
                    return (
                        <div>
                            {fnRecurrence()}
                        </div>
                    )
                case "Workflow":
                    return (
                        <div>
                            {fnLoadMultiLanguage()}
                        </div>

                    )
                case "Color":
                    return (
                        <div>
                            {fnColorPalateDialogue()}
                        </div>
                    )
                case 'Icon':
                    return (
                        <div>
                            {fnIconPickerDialogue()}
                        </div>
                    )
                case 'DataMigration':
                    let lnValue = 50876;
                    if (props.custom.sourcelink !== undefined && props.custom.sourcelink !== null && props.custom.sourcelink !== "") {
                        lnValue = props.custom.sourcelink;
                    }
                    return (
                        <div>{
                            fnDataMigrationDialogue({ visible: true, mode: props.custom.mode, value: lnValue, caption: "Data Migration", fnlUpdateModelValue: fnDataUpdateValue, uniqueid: props.custom.uniqueid })
                        }
                        </div>
                    )
            }


        }
        catch (err) {
            console.log(String(err))
        }
    }
    const fnColorPalate = () => {
        let lnmode = props.custom.disabled ? 'view' : 'add';
        let lsvalue = refCurrentElement.current.value;
        return (
            <div>
                <ColorPickerComponent ref={el => refColorPalate.current['colorpicker'] = el} inline={true} showButtons={false} value={lsvalue} modeSwitcher={false} />
            </div>
        )
    }
    const fnIconPicker = () => {

        return (
            <div>
                <SterIcon ref={el => refColorPalate.current['iconpicker'] = el} custom={{ id: props.custom.id + '_iconpicker', type: 'iconpopup' }} />
            </div>
        )
    }
    const fnDataMigrationPicker = (props) => {

        return (
            <OreImportData datatype="modal" custom={props} />
        )
    }
    //Data Migaration Dialog Start
    function fnDataMigrationDialogue(props) {
        try {
            let lsClass = props.mode === 'view' ? 'e-flat d-none' : 'e-flat';
            const fnDialogBtn = [
                { buttonModel: { content: "Ok", cssClass: lsClass, isPrimary: true, }, 'click': () => { fnlSaveDataMigration() } },
                { buttonModel: { content: 'Close', cssClass: 'e-flat', isPrimary: false, }, 'click': () => { refMultiLangDialog.current.visible = false } },
            ];
            if (refelementToBeRendered.current.hasOwnProperty("divdatamig")) {
                let unmountelementToBeRendered = refelementToBeRendered.current["divdatamig"];
                unmountelementToBeRendered.unmount();
            }
            if (document.getElementById("divmultilang") !== null) {
                let elementToBeRendered = ReactDOM.createRoot(document.getElementById("divmultilang"));
                refelementToBeRendered.current["divdatamig"] = elementToBeRendered;
                elementToBeRendered.render(
                    <DialogComponent
                        ref={refMultiLangDialog}
                        cssClass="ost-parameter-dialogue ost-content-zero-padding sterlo-scss"
                        width="100%" height="100%"
                        isModal={true}
                        visible={props.visible}
                        header={props.caption} showCloseIcon={false}
                        content={() => { return fnDataMigrationPicker(props) }}
                        buttons={fnDialogBtn}
                        enableResize={false} resizeHandles={['All']}

                    />
                );
            }
        }
        catch (err) {
            console.log(String(err))
        }
    }
    //Color Palate Dialog Start
    function fnColorPalateDialogue() {
        try {
            let lsClass = props.mode === 'view' ? 'e-flat d-none' : 'e-flat';
            const fnDialogBtn = [
                { buttonModel: { content: "Ok", cssClass: lsClass, isPrimary: true, }, 'click': () => { fnSaveColorPalatte(); } },
                { buttonModel: { content: 'Cancel', cssClass: 'e-flat btn-outline-primary', isPrimary: false, }, 'click': () => { refMultiLangDialog.current.visible = false } },
            ];
            if (refelementToBeRendered.current.hasOwnProperty("divmultilang")) {
                let unmountelementToBeRendered = refelementToBeRendered.current["divmultilang"];
                unmountelementToBeRendered.unmount();
            }
            if (document.getElementById("divmultilang") !== null) {
                let elementToBeRendered = ReactDOM.createRoot(document.getElementById("divmultilang"));
                refelementToBeRendered.current["divmultilang"] = elementToBeRendered;
                elementToBeRendered.render(
                    <DialogComponent
                        ref={refMultiLangDialog}
                        cssClass="ost-parameter-dialogue ost-content-zero-padding sterlo-scss"
                        width="300px" height="auto"
                        isModal={true}
                        visible={props.visible}
                        header={props.lscaption} showCloseIcon={false}
                        content={fnColorPalate}
                        buttons={fnDialogBtn}
                        enableResize={true} resizeHandles={['All']}

                    />
                );
            }
        }
        catch (err) {
            console.log(String(err))
        }
    }
    //------

    //IconPicker Dialog Start
    function fnIconPickerDialogue() {
        try {
            let lsClass = props.mode === 'view' ? 'e-flat d-none' : 'e-flat';
            const fnDialogBtn = [
                { buttonModel: { content: "Ok", cssClass: lsClass, isPrimary: true, }, 'click': () => { fnSaveIcon() } },
                {
                    buttonModel: { content: 'Cancel', cssClass: 'e-flat btn-outline-primary', isPrimary: false, }, 'click': () => {
                        refMultiLangDialog.current.visible = false;
                        refMultiLangDialog.current.refresh();
                    }
                },
            ];
            if (refelementToBeRendered.current.hasOwnProperty("divmultilang")) {
                let unmountelementToBeRendered = refelementToBeRendered.current["divmultilang"];
                unmountelementToBeRendered.unmount();
            }
            if (document.getElementById("divmultilang") !== null) {
                let elementToBeRendered = ReactDOM.createRoot(document.getElementById("divmultilang"));
                refelementToBeRendered.current["divmultilang"] = elementToBeRendered;
                elementToBeRendered.render(
                    <DialogComponent
                        ref={refMultiLangDialog}
                        cssClass="ost-parameter-dialogue ost-content-zero-padding sterlo-scss"
                        width="300px" height="auto"
                        isModal={true}
                        visible={props.visible}
                        header={props.lscaption} showCloseIcon={false}
                        content={fnIconPicker}
                        buttons={fnDialogBtn}
                        enableResize={true} resizeHandles={['All']}

                    />
                );
            }


        }
        catch (err) {
            console.log(' ' + String(err))
        }
    }
    //---

    //MultiLanguage - Dialog Start

    function fnLoadMultiLanguage() {
        if (props.custom.uniqueid) {
            setisLoading(true, props.custom.uniqueid)
        }
        else {
            glbScreenLoader(true);
        }

        let lnmode = props.custom.disabled ? 'view' : 'add';
        let loLanguData = glbGetLanguageJSON();
        let lsDeflang = glbGetLocalStorage("deflang");
        let lsApplang = glbGetLocalStorage("applang");
        if (lsApplang !== null && lsApplang !== '') {
            let loSplitApplang = lsApplang.split(',');
            if (loSplitApplang.length > 0 && loLanguData.length > 0) {
                let loAppliLang = loLanguData.filter((obj1) => loSplitApplang.some((obj2) => obj2 === obj1.code));
                if (loAppliLang.length > 0 && lsDeflang !== null && lsDeflang !== '') {
                    refMultiLangData.current = loAppliLang.filter(e => e.code !== lsDeflang);
                }
            }
        }
        setTimeout(() => {
            if (refelementToBeRendered.current.hasOwnProperty("divmultilang")) {
                let unmountelementToBeRendered = refelementToBeRendered.current["divmultilang"];
                unmountelementToBeRendered.unmount();
            }
            if (document.getElementById("divmultilang") !== null) {
                let elementToBeRendered = ReactDOM.createRoot(document.getElementById("divmultilang"));
                refelementToBeRendered.current["divmultilang"] = elementToBeRendered;
                elementToBeRendered.render(
                    <TempMultiLanguage visible={true} uniqueid={props.custom.uniqueid} mode={lnmode} lscaption={props.custom.caption} data={refSaveMultiLangVal.current} alwspint={props.custom.alwsplinput} seltype={props.custom.splinput} />
                );
            }
            if (props.custom.uniqueid) {
                setisLoading(false, props.custom.uniqueid)
            }
            else {
                glbScreenLoader(false);
            }
        }, 700);

    }

    function TempMultiLanguage(psdata) {
        let lsClass = psdata.mode === 'view' ? 'e-flat d-none' : 'e-flat';
        let lsWidth = psdata.seltype === 'Workflow' ? "1450px" : "700px";
        let lsHeight = psdata.seltype === 'Workflow' ? "700px" : "auto";
        let lnAppslno = props.custom.dappslno !== undefined ? props.custom.dappslno : 0;
        let loCusValue = [];
        if (psdata.seltype === 'Workflow') {
            if (refCurrentElement.current !== undefined && refCurrentElement.current.value !== null && refCurrentElement.current.value !== '') {
                loCusValue = JSON.parse(refCurrentElement.current.value)
            }
        }
        const fnDialogBtn = [
            { buttonModel: { content: "Update", cssClass: lsClass, isPrimary: true, }, 'click': () => { fnSaveMultiLanguage(psdata.seltype) } },
            { buttonModel: { content: 'Cancel', cssClass: 'e-flat btn-outline-primary', isPrimary: false, }, 'click': () => { refMultiLangDialog.current.visible = false } },
        ];

        function fnMultiLanguageContent() {
            return (
                <React.Fragment>
                    <div className="p-2">
                        {
                            psdata.seltype !== undefined && psdata.seltype === 'Language' && refMultiLangData.current.length > 0 ?
                                refMultiLangData.current.map((e, i) => {
                                    let lsvalue = ''
                                    if (Array.isArray(psdata.data) && psdata.data.length > 0) {
                                        psdata.data.forEach((item) => {
                                            if (item && typeof item === 'object') {
                                                let key = Object.keys(item)[0];
                                                if (key === e.code) {
                                                    lsvalue = item[key] || '';
                                                }
                                            }
                                        })
                                    }
                                    return (
                                        <React.Fragment key={i}>
                                            <label>{e.name}</label>
                                            <TextBoxComponent ref={el => refMultiLangControls.current[e.code] = el} value={lsvalue} />
                                        </React.Fragment>
                                    )
                                })
                                : psdata.seltype !== undefined && psdata.seltype === 'Workflow' ?
                                    <PgeWorkFlow ref={refCustomWorkflow} parameters={{ "mode": "add", "dname": "custom", "appslno": lnAppslno }} uniqueid={psdata.uniqueid} visible='true' scropen={"sterinput"} cusdata={loCusValue} /> : null
                        }
                    </div>
                </React.Fragment>
            );
        }

        return (
            <div>
                <DialogComponent ref={refMultiLangDialog}
                    cssClass="ost-parameter-dialogue ost-content-zero-padding sterlo-scss"
                    width={lsWidth} height={lsHeight}
                    isModal={true}
                    visible={psdata.visible}
                    header={psdata.lscaption} showCloseIcon={true}
                    content={fnMultiLanguageContent}
                    buttons={fnDialogBtn}
                    enableResize={true} resizeHandles={['All']}

                >
                </DialogComponent>
            </div>
        )
    }

    function fnSaveRecurrence() {
        if (refRecurrence.current) {
            const ruleValue = refRecurrence.current.getValue();
            refCurrentElement.current.value = ruleValue;
            refMultiLangDialog.current.visible = false;
            refMultiLangDialog.current.refresh();
            if (props.custom.events !== "" && props.custom.events !== null &&
                props.custom.events !== undefined && props.custom.hasOwnProperty('fnlHandleEvent')) {
                props.custom.fnlHandleEvent(props.custom, "onChange", ruleValue);
            } else if (props.custom.events !== "" && props.custom.events !== null &&
                props.custom.events !== undefined && props.custom.hasOwnProperty('events')) {
                props.custom.events(props.custom, "onChange", ruleValue);
            }
        }
    }

    function fnRecurrence() {
        let lsClass = props.mode === 'view' ? 'e-flat d-none' : 'e-flat';
        const fnDialogBtn = [
            { buttonModel: { content: "Ok", cssClass: lsClass, isPrimary: true, }, 'click': () => { fnSaveRecurrence() } },
            {
                buttonModel: { content: 'Cancel', cssClass: 'e-flat btn-outline-primary', isPrimary: false, }, 'click': () => {
                    refMultiLangDialog.current.visible = false;
                    refMultiLangDialog.current.refresh();
                }
            },
        ];
        if (refelementToBeRendered.current.hasOwnProperty("divmultilang")) {
            let unmountelementToBeRendered = refelementToBeRendered.current["divmultilang"];
            unmountelementToBeRendered.unmount();
        }
        if (document.getElementById("divmultilang") !== null) {
            let elementToBeRendered = ReactDOM.createRoot(document.getElementById("divmultilang"));
            refelementToBeRendered.current["divmultilang"] = elementToBeRendered;
            elementToBeRendered.render(
                <DialogComponent
                    ref={refMultiLangDialog}
                    cssClass="ost-parameter-dialogue ost-content-zero-padding sterlo-scss"
                    height="500px"
                    width="600px"
                    isModal={true}
                    visible={true}
                    header={"Recurrence"}
                    showCloseIcon={false}
                    content={fnTempRecurrence}
                    buttons={fnDialogBtn}
                    enableResize={false}
                />
            );
        }
    }

    function fnSaveMultiLanguage(pstype) {
        let loResult = [];
        if (pstype !== undefined && pstype === 'Language') {
            if (refMultiLangData.current.length > 0) {
                let loLagData = refMultiLangData.current;
                for (let i = 0; i < loLagData.length; i++) {
                    if (refMultiLangControls.current[loLagData[i].code] !== undefined) {
                        let lsobj = {};
                        let lsCode = loLagData[i].code;
                        let lsValue = refMultiLangControls.current[loLagData[i].code].value;
                        lsobj[`${lsCode}`] = `${lsValue}`
                        loResult.push(lsobj);
                    }
                }
            }
            refSaveMultiLangVal.current = loResult;
        } else if (pstype !== undefined && pstype === 'Workflow') {
            let loData = refCustomWorkflow.current.fnGridData();
            if (loData.length > 0) {
                refCurrentElement.current.value = JSON.stringify(loData);
                props.custom.value = JSON.stringify(loData);
            }
        }
        refMultiLangDialog.current.visible = false;
    }
    function fnSaveColorPalatte() {
        try {
            if (refColorPalate.current['colorpicker'] !== undefined && refColorPalate.current['colorpicker'] !== null && refColorPalate.current['colorpicker'] !== '') {
                let lsvalue = refColorPalate.current['colorpicker'].value;
                refCurrentElement.current.value = '   ' + lsvalue;
                refCurrentElement.current.element.style.color = lsvalue;
                refCurrentElement.current.refresh();
                props.custom.value = lsvalue;
                refMultiLangDialog.current.visible = false;
                refMultiLangDialog.current.refresh();
                props.custom.colorcode = lsvalue;
                refColorPalate.current['colorspan'].classList.add('p-2')
                refColorPalate.current['colorspan_p'].classList.add('ost-textcolorpicker');
                //ost-cl-piker
                refColorPalate.current['colorspan'].classList.add('ost-cl-piker');
                refColorPalate.current['colorspan'].style.backgroundColor = lsvalue;

            }
        }
        catch (err) {
            console.log(String(err))

        }

    }

    // DataMigration
    async function fnlSaveDataMigration() {
        try {
            if (refBactchNoValue.current !== "" && refBactchNoValue.current !== undefined && refBactchNoValue.current !== null) {
                if (props.custom.events !== "" && props.custom.events !== undefined && props.custom.events !== null && (typeof props.custom.events !== "object" || (typeof props.custom.events === "object" && Object.keys(props.custom.events).length > 0))) {
                    if (props.custom.fnlHandleEvent !== undefined) {
                        await props.custom.fnlHandleEvent(props.custom, "OnAfterDataImport");
                    }
                }
                else if (props.custom.type === "ETL") {
                    await props.custom.dataBinding()
                }
                refMultiLangDialog.current.visible = false
                refBactchNoValue.current = null
            }
            else {
                showAlert("Please Import Data", "error")
            }
        }
        catch (err) {
            console.log(String(err))

        }

    }

    //MultiLanguage - Dialog End


    //
    const fnSaveIcon = () => {
        try {
            let lsvalue = refColorPalate.current['iconpicker'].fnlGetCtrlProperty('value');
            if (refMultiLangDialog.current !== undefined && refMultiLangDialog.current !== null) {
                // refColorPalate.current['iconsapn'].classList.remove('fab');
                if (typeof props.custom.value === 'string' && props.custom.value !== '') {
                    let lavalue = props.custom.value.split(' ');
                    if (Array.isArray(lavalue) && lavalue.length > 0) {
                        lavalue.forEach((item) => {
                            refColorPalate.current['iconsapn'].classList.remove(item)
                        })
                    }
                    else {
                        refColorPalate.current['iconsapn'].classList.remove(props.custom.value);
                    }
                }

                props.custom.value = lsvalue;
                let lasplitval = lsvalue.split(' ');
                if (Array.isArray(lasplitval) && lasplitval.length > 0) {
                    lasplitval.forEach((item) => {
                        refColorPalate.current['iconsapn'].classList.add(item);
                    })
                }
                else {
                    refColorPalate.current['iconsapn'].classList.add(lsvalue);
                }
                refColorPalate.current['colorspan_p'].classList.add('ost-textcolorpicker');
                refColorPalate.current['iconsapn'].classList.add('ost-cl-piker');
                refCurrentElement.current.value = '   ' + String(lsvalue);
                refCurrentElement.current.refresh();
                refMultiLangDialog.current.visible = false;
                refMultiLangDialog.current.refresh();
            }

        }
        catch (err) {
            console.log('save icon function error ' + String(err))
        }
    }
    //
    function fnTempRecurrence() {
        let pspropsVal = props.custom;
        let initialRuleValue = "";
        if (!!refCurrentElement.current && refCurrentElement.current.value !== "") {
            initialRuleValue = refCurrentElement.current.value;
            pspropsVal.value = refCurrentElement.current.value;
        }

        return (
            <div>
                <SterRuleGenerator custom={pspropsVal} ref={refRecurrence} initialRule={initialRuleValue} />
            </div>
        )
    }

    return (
        <div ref={refParentDivElement} className={props.custom.ispreview === true && (props.custom.hide === true || props.custom.hide === "true") ? "d-none" : ""}
            id={props.custom.id} ctrlcode={props.custom.ctrlcode} style={(fontStyle !== "") ? { fontFamily: fontStyle } : {}}>
            <div className={`ost-textinput-fields-main tac-fields ${props.custom.alwsplinput !== undefined && props.custom.alwsplinput !== '' && props.custom.alwsplinput && props.custom.splinput !== undefined && props.custom.splinput !== null && props.custom.splinput !== "Standard" && props.custom.splinput !== '' ? 'ost-multi-lang-text-control' : 'ost-normal-text-control'}`}>
                {/* <label htmlFor={props.custom.caption}>{props.custom.caption}</label> */}
                {
                    (props.custom.caption !== "" && props.custom.fldtype !== "Grid") ?
                        <div className='ost-textinput-label'>
                            {/* <SterLabel ref={refSterLabel} custom={props.custom} /> */}
                            <div id={"divsterlabel_" + props.custom.uniqueid + props.custom.id}>
                                <TempSterLabel custom={props.custom} />
                            </div>
                        </div>
                        :
                        props.custom.caption !== "" ?
                            < TempSterLabel custom={props.custom} />
                            : null
                }
                <div id={`steratm_${props.custom.id}`} ref={el => refColorPalate.current['colorspan_p'] = el} className={`ost-textinput-field`}
                    style={props.custom.style !== "" && props.custom.style != undefined ? JSON.parse(props.custom.style) : {}}
                // title={propsvalue}
                >
                    {typeof props.custom.alwsplinput === 'boolean' && props.custom.alwsplinput && typeof props.custom.splinput === 'string' && props.custom.splinput.toLowerCase() === "color" ?
                        <span className='fs-14 mb-1 ost-txt-tree-btn-input position-absolute  start-0 bottom-0 ost-cl-piker' ref={el => refColorPalate.current['colorspan'] = el}></span> : null
                    }
                    {
                        typeof props.custom.alwsplinput === 'boolean' && props.custom.alwsplinput && typeof props.custom.splinput === 'string' && props.custom.splinput.toLowerCase() === "icon" ?
                            <span className='fs-14 mb-1 ost-txt-tree-btn-input position-absolute  start-0 bottom-0 ost-cl-piker' ref={el => refColorPalate.current['iconsapn'] = el}></span> : null
                    }

                    <div className='ost-grp-control'>
                        <TextBoxComponent className={props.custom.className} id={props.custom.id} ref={refCurrentElement} name={props.custom.name} value={props.custom.value} enabled={!props.custom.disabled} placeholder={props.custom.placeholder}
                            // style={props.custom.style !== "" && props.custom.style != undefined ? JSON.parse(props.custom.style) : {}}
                            // onValueChange={(e, val) => onValueChange(e, val)}
                            onChange={(e) => { fnlOnChange(e); fnlonControlRendered("onmanualchange") }}
                            onBlur={(e) => fnlonBlur(e)}
                            input={() => { onInput() }}
                            created={() => { onCreate() }}
                            onKeyDown={fnlonKeyDown}
                            validateFunction={fnlValidate}
                            fnlSetCtrlProperty={fnlSetCtrlProperty}
                            fnlGetCtrlProperty={fnlGetCtrlProperty}
                            type={props.custom.ismasked !== undefined && props.custom.ismasked !== null && props.custom.ismasked !== '' && (props.custom.ismasked === 'true' || props.custom.ismasked === true) ? 'password' : 'text'}
                            multiline={props.custom.multiline !== "" && props.custom.multiline !== null && props.custom.multiline !== undefined ? props.custom.multiline : false}
                        />
                        {
                            props.custom.alwsplinput !== undefined && props.custom.alwsplinput !== '' && props.custom.alwsplinput && props.custom.splinput !== undefined && props.custom.splinput !== null && props.custom.splinput !== "Standard" && props.custom.splinput !== '' ?
                                <button ref={refSpclInpBtn} disabled={(props.custom.splinput === "Recurrence" || props.custom.splinput == "Color") && (props.custom.disabled === true || props.custom.disabled === "true") ? true : false} type='button' className='btn btn-sm btn-light fs-14 mb-1 ost-txt-tree-btn-input p-0' title={props.custom.caption} onClick={() => DialogLoader()}
                                ><i className={`${props.custom.splinput === 'Language' ? "far fa-language" : "far fa-ellipsis-h"}`}></i></button> : null
                        }
                        {
                            (typeof props.custom.subtext === "string" && props.custom.subtext !== "" && props.custom.subtext !== null && props.custom.subtext !== undefined) ?
                                <div type="text" className={"ost-frm-helper-text fs-9 opacity-75 text-dark"}>
                                    <i>{props.custom.subtext}</i>
                                </div> : null
                        }
                    </div>
                </div>


                {/* <InputText ref={ref} name={props.custom.name} placeholder={props.custom.placeholder} value={propsvalue} disabled={props.custom.disabled} visible={props.custom.visible}
                className={props.custom.classname ? props.custom.classname : ''} style={props.custom.style ? JSON.parse(props.custom.style) : {}}
                onChange={(e) => { fnlOnChange(e); }} validateFunction={fnlValidate} onBlur={(e) => fnlValidate('', e.target.value)}
            /> */}
                {
                    // (propserrormsg !== "") ? <TempSterLabel showmsg={true} custom={{ caption: propserrormsg }} msg={propserrormsg} /> : <></>
                }
            </div>
            <div id='divmultilang'>

            </div>
        </div >
    );
})
export default SterInputText;

