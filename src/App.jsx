import { useMemo, useState } from "react";
import Lottie from "lottie-react";
import "./App.css";

const makeQuestion = (number) => ({
  id: `q-${Date.now()}-${number}`,
  title: `Question ${number}`,
  description: "Please select your answer.",
  type: "Single Choice",
  options: ["Option 1", "Option 2"],
  comments: false,
  conditionQuestion: "",
  conditionAnswer: "",
});

const initialQuestions = [makeQuestion(1), makeQuestion(2)];

const initialStyle = {
  background: "#ffffff",
  backdrop: "#20243a",
  backdropOpacity: 35,
  radius: 18,
  titleColor: "#252941",
  titleSize: 22,
  titleAlign: "left",
  titleWeight: "700",
  subtitleColor: "#777b8e",
  subtitleSize: 14,
  subtitleAlign: "left",
  optionLayout: "Radio Style",
  optionHeight: 48,
  optionSpacing: 10,
  optionRadius: 10,
  selectedBorder: "#7772b5",
  selectedText: "#514b91",
  selectedBackground: "#f0effa",
  unselectedBorder: "#e1e2eb",
  unselectedText: "#34384d",
  unselectedBackground: "#ffffff",
  commentBorder: "#dfe1e9",
  commentText: "#34384d",
  commentBackground: "#ffffff",
  buttonText: "#ffffff",
  buttonBackground: "#716bad",
  buttonBorder: "#716bad",
  buttonRadius: 10,
  buttonHeight: 48,
  buttonFullWidth: true,
  buttonAlign: "center",
  crossEnabled: true,
  crossColor: "#5b5f70",
  crossFill: "#f3f3f8",
  crossSize: 34,
  thankTitleColor: "#252941",
  thankSubtitleColor: "#777b8e",
  thankImageWidth: 120,
  thankImageHeight: 100,
  backdropOpacity: 35,
  fontFamily: "DM Sans",
  titleStyle: "normal", subtitleFamily: "DM Sans", subtitleWeight: "400", subtitleStyle: "normal",
  titleTop: 0, titleRight: 0, titleBottom: 8, titleLeft: 0,
  subtitleTop: 0, subtitleRight: 0, subtitleBottom: 22, subtitleLeft: 0,
  radiusTL: 18, radiusTR: 18, radiusBL: 18, radiusBR: 18,
  bulletSpacing: 10, optionRadiusTL: 10, optionRadiusTR: 10, optionRadiusBL: 10, optionRadiusBR: 10,
  selectedBorderWidth: 1, selectedFamily: "DM Sans", selectedSize: 11, selectedWeight: "400", selectedStyle: "normal", selectedAlign: "left",
  unselectedBorderWidth: 1, unselectedFamily: "DM Sans", unselectedSize: 11, unselectedWeight: "400", unselectedStyle: "normal", unselectedAlign: "left",
  commentBorderWidth: 1, commentFamily: "DM Sans", commentSize: 11, commentWeight: "400", commentStyle: "normal", commentAlign: "left",
  buttonFamily: "DM Sans", buttonSize: 11, buttonWeight: "700", buttonStyle: "normal", buttonWidth: 100, buttonBorderWidth: 1,
  buttonRadiusTL: 10, buttonRadiusTR: 10, buttonRadiusBL: 10, buttonRadiusBR: 10,
  buttonTop: 0, buttonRight: 0, buttonBottom: 0, buttonLeft: 0,
  crossStyle: "Circle", crossStroke: "#5b5f70", crossTop: 0, crossRight: 0, crossBottom: 0, crossLeft: 0,
  thankTitleFamily: "DM Sans", thankTitleSize: 22, thankTitleWeight: "800", thankTitleStyle: "normal", thankTitleAlign: "center",
  thankSubtitleFamily: "DM Sans", thankSubtitleSize: 11, thankSubtitleWeight: "400", thankSubtitleStyle: "normal", thankSubtitleAlign: "center",
  thankTitleTop: 0, thankTitleRight: 0, thankTitleBottom: 0, thankTitleLeft: 0,
  thankSubtitleTop: 0, thankSubtitleRight: 0, thankSubtitleBottom: 12, thankSubtitleLeft: 0,
  thankImageTop: 0, thankImageRight: 0, thankImageBottom: 0, thankImageLeft: 0,
  thankButtonText: "#ffffff", thankButtonBg: "#716bad", thankButtonBorder: "#716bad", thankButtonHeight: 48, thankButtonWidth: 100, thankButtonRadius: 10, thankButtonRadiusTL: 10, thankButtonRadiusTR: 10, thankButtonRadiusBL: 10, thankButtonRadiusBR: 10, thankButtonFullWidth: true,
  thankButtonFamily: "DM Sans", thankButtonSize: 11, thankButtonWeight: "700", thankButtonStyle: "normal", thankButtonBorderWidth: 1,
  thankButtonAlign: "center", thankButtonTop: 0, thankButtonRight: 0, thankButtonBottom: 0, thankButtonLeft: 0,
};

function App() {
  const [activeTab, setActiveTab] = useState("Content");
  const [questionCount, setQuestionCount] = useState(2);
  const [questions, setQuestions] = useState(initialQuestions);
  const [activeQuestion, setActiveQuestion] = useState(0);
  const [submitText, setSubmitText] = useState("Submit");
  const [thankEnabled, setThankEnabled] = useState(true);
  const [thankTitle, setThankTitle] = useState("Thank you!");
  const [thankDescription, setThankDescription] = useState("Your response has been submitted successfully.");
  const [thankButton, setThankButton] = useState("Done");
  const [redirectUrl, setRedirectUrl] = useState("");
  const [redirectMode, setRedirectMode] = useState("none");
  const [mediaUrl, setMediaUrl] = useState("");
  const [mediaName, setMediaName] = useState("");
  const [lottieData, setLottieData] = useState(null);
  const [crossIcon, setCrossIcon] = useState("");
  const [style, setStyle] = useState(initialStyle);
  const [answers, setAnswers] = useState({});
  const [comments, setComments] = useState({});
  const [previewPage, setPreviewPage] = useState(0);
  const [submitted, setSubmitted] = useState(false);
  const [displayDelay, setDisplayDelay] = useState(0);

  const visibleQuestions = useMemo(() => questions.filter((q) => {
    if (!q.conditionQuestion || !q.conditionAnswer) return true;
    const answer = answers[q.conditionQuestion];
    return Array.isArray(answer) ? answer.includes(q.conditionAnswer) : answer === q.conditionAnswer;
  }), [questions, answers]);

  const updateQuestion = (id, changes) => setQuestions((old) => old.map((q) => q.id === id ? { ...q, ...changes } : q));
  const updateStyle = (key, value) => setStyle((old) => ({ ...old, [key]: value }));

  const changeQuestionCount = (value) => {
    const count = Math.max(1, Math.min(20, Number(value) || 1));
    setQuestionCount(count);
    setQuestions((old) => {
      if (count > old.length) return [...old, ...Array.from({ length: count - old.length }, (_, i) => makeQuestion(old.length + i + 1))];
      return old.slice(0, count);
    });
    setActiveQuestion((old) => Math.min(old, count - 1));
  };

  const resetPreview = () => {
    setAnswers({});
    setComments({});
    setPreviewPage(0);
    setSubmitted(false);
  };

  const currentPreviewQuestion = visibleQuestions[previewPage];
  const isLastQuestion = previewPage >= visibleQuestions.length - 1;

  const submitSurvey = () => {
    if (thankEnabled) setSubmitted(true);
    else {
      alert("Survey response submitted!");
      resetPreview();
    }
  };

  const renderContentEditor = () => (
    <div className="editor-stack">
      <section className="editor-card">
        <div className="card-heading"><div><span className="eyebrow">01 · INTRODUCTION</span><h2>Survey setup</h2></div></div>
        <label className="field-label">Number of question pages</label>
        <input type="number" min="1" max="20" value={questionCount} onChange={(e) => changeQuestionCount(e.target.value)} />
        <p className="helper">Each question is displayed on its own page in the mobile preview.</p>
      </section>

      <section className="editor-card">
        <div className="card-heading"><div><span className="eyebrow">02 · QUESTION PAGES</span><h2>Build your questions</h2></div><span className="count-pill">{questions.length} pages</span></div>
        <div className="question-tabs">
          {questions.map((q, i) => <button key={q.id} className={activeQuestion === i ? "question-tab active" : "question-tab"} onClick={() => setActiveQuestion(i)}>Q{i + 1}</button>)}
          <button className="add-tab" onClick={() => changeQuestionCount(questionCount + 1)}>＋</button>
        </div>
        {questions[activeQuestion] && (() => {
          const q = questions[activeQuestion];
          return <div className="form-grid">
            <label className="field-label full">Question title<input value={q.title} onChange={(e) => updateQuestion(q.id, { title: e.target.value })} placeholder="Enter question title" /></label>
            <label className="field-label full">Question description<textarea rows="2" value={q.description} onChange={(e) => updateQuestion(q.id, { description: e.target.value })} placeholder="Add a short description" /></label>
            <label className="field-label full">Answer type<select value={q.type} onChange={(e) => updateQuestion(q.id, { type: e.target.value })}><option>Single Choice</option><option>Multiple Choice</option><option>Short Text</option><option>Long Text</option></select></label>
            {(q.type === "Single Choice" || q.type === "Multiple Choice") && <div className="full">
              <div className="inline-heading"><span className="field-label">Answer options</span><button className="text-button" onClick={() => updateQuestion(q.id, { options: [...q.options, `Option ${q.options.length + 1}`] })}>＋ Add option</button></div>
              {q.options.map((option, i) => <div className="option-edit-row" key={`${q.id}-${i}`}><span className="option-index">{i + 1}</span><input value={option} onChange={(e) => updateQuestion(q.id, { options: q.options.map((item, j) => j === i ? e.target.value : item) })} /><button className="remove-button" disabled={q.options.length <= 2} onClick={() => updateQuestion(q.id, { options: q.options.filter((_, j) => j !== i) })}>×</button></div>)}
              <p className="helper">At least two options are required. Add as many as you need.</p>
            </div>}
            <label className="toggle-row full"><span><strong>Additional comments</strong><small>Allow respondents to add a comment to this question.</small></span><input type="checkbox" checked={q.comments} onChange={(e) => updateQuestion(q.id, { comments: e.target.checked })} /></label>
            <div className="full condition-box">
              <strong>Conditional logic <span className="optional">· optional</span></strong>
              <p className="helper">Show this question only when an earlier question has a particular answer.</p>
              <label className="field-label">Based on question<select value={q.conditionQuestion} onChange={(e) => updateQuestion(q.id, { conditionQuestion: e.target.value, conditionAnswer: "" })}><option value="">Always show this question</option>{questions.slice(0, activeQuestion).filter((item) => ["Single Choice", "Multiple Choice"].includes(item.type)).map((item, i) => <option key={item.id} value={item.id}>Question {i + 1}: {item.title || "Untitled"}</option>)}</select></label>
              {q.conditionQuestion && <label className="field-label">Show when answer is<select value={q.conditionAnswer} onChange={(e) => updateQuestion(q.id, { conditionAnswer: e.target.value })}><option value="">Choose an answer</option>{(questions.find((item) => item.id === q.conditionQuestion)?.options || []).map((option) => <option key={option}>{option}</option>)}</select></label>}
            </div>
            <div className="full question-actions"><button className="danger-button" disabled={questions.length <= 1} onClick={() => { changeQuestionCount(questionCount - 1); setActiveQuestion(Math.max(0, activeQuestion - 1)); }}>Delete question</button></div>
          </div>;
        })()}
      </section>

      <section className="editor-card">
        <div className="card-heading"><div><span className="eyebrow">03 · SUBMISSION</span><h2>Submit button</h2></div></div>
        <label className="field-label">Button text<input value={submitText} onChange={(e) => setSubmitText(e.target.value)} /></label>
      </section>

      <section className="editor-card">
        <div className="card-heading"><div><span className="eyebrow">04 · THANK YOU PAGE</span><h2>Confirmation screen</h2></div><label className="switch"><input type="checkbox" checked={thankEnabled} onChange={(e) => setThankEnabled(e.target.checked)} /><span /></label></div>
        {thankEnabled && <div className="form-grid">
          <label className="field-label full">Thank you title<input value={thankTitle} onChange={(e) => setThankTitle(e.target.value)} /></label>
          <label className="field-label full">Thank you description<textarea rows="2" value={thankDescription} onChange={(e) => setThankDescription(e.target.value)} /></label>
          <label className="field-label full">Upload media (PNG, JPG, GIF, or Lottie JSON)<input type="file" accept="image/png,image/jpeg,image/gif,.json,application/json" onChange={(e) => { const file = e.target.files?.[0]; if (file) { setMediaName(file.name); if (file.name.toLowerCase().endsWith(".json")) { const reader = new FileReader(); reader.onload = () => { try { setLottieData(JSON.parse(reader.result)); setMediaUrl(""); } catch { setLottieData(null); alert("Please choose a valid Lottie JSON file."); } }; reader.readAsText(file); } else { setLottieData(null); setMediaUrl(URL.createObjectURL(file)); } } }} /></label>
          {mediaName && <p className="helper full">Selected: {mediaName}</p>}
          <label className="field-label full">CTA button text<input value={thankButton} onChange={(e) => setThankButton(e.target.value)} /></label>
          <label className="field-label full">Redirect after CTA<select value={redirectMode} onChange={(e) => setRedirectMode(e.target.value)}><option value="none">No redirect</option><option value="url">Redirect to URL</option></select></label>
          {redirectMode === "url" && <label className="field-label full">Redirect URL<input type="url" placeholder="https://example.com" value={redirectUrl} onChange={(e) => setRedirectUrl(e.target.value)} /></label>}
        </div>}
      </section>
    </div>
  );

  const renderStylingEditor = () => (
    <div className="editor-stack">
      <section className="editor-card"><div className="card-heading"><div><span className="eyebrow">01 · APPEARANCE</span><h2>General appearance</h2></div></div>
        <div className="style-grid">
          <ColorField label="Background color" value={style.background} onChange={(v) => updateStyle("background", v)} />
          <ColorField label="Backdrop color" value={style.backdrop} onChange={(v) => updateStyle("backdrop", v)} />
          <RangeField label="Corner radius" value={style.radius} min="0" max="36" onChange={(v) => updateStyle("radius", v)} suffix="px" />
          <RangeField label="Backdrop opacity" value={style.backdropOpacity} min="0" max="100" onChange={(v) => updateStyle("backdropOpacity", v)} suffix="%" />
          <RangeField label="Display delay" value={displayDelay} min="0" max="30" onChange={setDisplayDelay} suffix=" sec" />
        </div>
      </section>
      <section className="editor-card"><div className="card-heading"><div><span className="eyebrow">02 · TYPOGRAPHY</span><h2>Question title & subtitle</h2></div></div>
        <div className="style-grid">
          <ColorField label="Title color" value={style.titleColor} onChange={(v) => updateStyle("titleColor", v)} />
          <RangeField label="Title font size" value={style.titleSize} min="14" max="36" onChange={(v) => updateStyle("titleSize", v)} suffix="px" />
          <SelectField label="Title weight" value={style.titleWeight} options={["400", "500", "600", "700", "800"]} onChange={(v) => updateStyle("titleWeight", v)} />
          <SelectField label="Title alignment" value={style.titleAlign} options={["left", "center", "right"]} onChange={(v) => updateStyle("titleAlign", v)} />
          <ColorField label="Subtitle color" value={style.subtitleColor} onChange={(v) => updateStyle("subtitleColor", v)} />
          <RangeField label="Subtitle font size" value={style.subtitleSize} min="10" max="24" onChange={(v) => updateStyle("subtitleSize", v)} suffix="px" />
          <SelectField label="Subtitle alignment" value={style.subtitleAlign} options={["left", "center", "right"]} onChange={(v) => updateStyle("subtitleAlign", v)} />
        </div>
      </section>
      <section className="editor-card"><div className="card-heading"><div><span className="eyebrow">03 · OPTIONS</span><h2>Option list style</h2></div></div>
        <div className="style-grid">
          <SelectField label="Option layout" value={style.optionLayout} options={["Radio Style", "Checkbox Style", "Filled Option", "Alternative Layout"]} onChange={(v) => updateStyle("optionLayout", v)} />
          <RangeField label="Option height" value={style.optionHeight} min="34" max="70" onChange={(v) => updateStyle("optionHeight", v)} suffix="px" />
          <RangeField label="Option spacing" value={style.optionSpacing} min="2" max="24" onChange={(v) => updateStyle("optionSpacing", v)} suffix="px" />
          <RangeField label="Option corner radius" value={style.optionRadius} min="0" max="28" onChange={(v) => updateStyle("optionRadius", v)} suffix="px" />
          <ColorField label="Selected border" value={style.selectedBorder} onChange={(v) => updateStyle("selectedBorder", v)} />
          <ColorField label="Selected text" value={style.selectedText} onChange={(v) => updateStyle("selectedText", v)} />
          <ColorField label="Selected background" value={style.selectedBackground} onChange={(v) => updateStyle("selectedBackground", v)} />
          <ColorField label="Unselected border" value={style.unselectedBorder} onChange={(v) => updateStyle("unselectedBorder", v)} />
          <ColorField label="Unselected text" value={style.unselectedText} onChange={(v) => updateStyle("unselectedText", v)} />
          <ColorField label="Unselected background" value={style.unselectedBackground} onChange={(v) => updateStyle("unselectedBackground", v)} />
        </div>
      </section>
      <section className="editor-card"><div className="card-heading"><div><span className="eyebrow">04 · INPUTS & BUTTONS</span><h2>Comments and CTA button</h2></div></div>
        <div className="style-grid">
          <ColorField label="Comment border" value={style.commentBorder} onChange={(v) => updateStyle("commentBorder", v)} />
          <ColorField label="Comment text" value={style.commentText} onChange={(v) => updateStyle("commentText", v)} />
          <ColorField label="Comment background" value={style.commentBackground} onChange={(v) => updateStyle("commentBackground", v)} />
          <ColorField label="Button text" value={style.buttonText} onChange={(v) => updateStyle("buttonText", v)} />
          <ColorField label="Button background" value={style.buttonBackground} onChange={(v) => updateStyle("buttonBackground", v)} />
          <ColorField label="Button border" value={style.buttonBorder} onChange={(v) => updateStyle("buttonBorder", v)} />
          <RangeField label="Button height" value={style.buttonHeight} min="36" max="68" onChange={(v) => updateStyle("buttonHeight", v)} suffix="px" />
          <RangeField label="Button radius" value={style.buttonRadius} min="0" max="28" onChange={(v) => updateStyle("buttonRadius", v)} suffix="px" />
          <SelectField label="Button alignment" value={style.buttonAlign} options={["left", "center", "right"]} onChange={(v) => updateStyle("buttonAlign", v)} />
          <label className="toggle-row full"><span><strong>Full-width CTA button</strong><small>Stretch the button across the preview.</small></span><input type="checkbox" checked={style.buttonFullWidth} onChange={(e) => updateStyle("buttonFullWidth", e.target.checked)} /></label>
        </div>
      </section>
      <section className="editor-card"><div className="card-heading"><div><span className="eyebrow">05 · CLOSE CONTROL</span><h2>Cross button</h2></div><label className="switch"><input type="checkbox" checked={style.crossEnabled} onChange={(e) => updateStyle("crossEnabled", e.target.checked)} /><span /></label></div>
        <div className="style-grid">
          <ColorField label="Cross color" value={style.crossColor} onChange={(v) => updateStyle("crossColor", v)} />
          <ColorField label="Fill color" value={style.crossFill} onChange={(v) => updateStyle("crossFill", v)} />
          <RangeField label="Cross size" value={style.crossSize} min="24" max="48" onChange={(v) => updateStyle("crossSize", v)} suffix="px" />
        </div>
      </section>
      <section className="editor-card"><div className="card-heading"><div><span className="eyebrow">06 · THANK YOU</span><h2>Thank you page styling</h2></div></div>
        <div className="style-grid">
          <ColorField label="Thank you title color" value={style.thankTitleColor} onChange={(v) => updateStyle("thankTitleColor", v)} />
          <ColorField label="Thank you subtitle color" value={style.thankSubtitleColor} onChange={(v) => updateStyle("thankSubtitleColor", v)} />
          <RangeField label="Media width" value={style.thankImageWidth} min="50" max="240" onChange={(v) => updateStyle("thankImageWidth", v)} suffix="px" />
          <RangeField label="Media height" value={style.thankImageHeight} min="50" max="200" onChange={(v) => updateStyle("thankImageHeight", v)} suffix="px" />
        </div>
      </section>
      <section className="editor-card"><div className="card-heading"><div><span className="eyebrow">07 · ADVANCED STYLING</span><h2>Complete style controls</h2></div></div>
        <p className="helper">Fine-tune fonts, individual corners, spacing, borders and thank-you button styling. Changes update the preview instantly.</p>
        <h3 className="style-subheading">Appearance corners</h3><div className="style-grid">{["radiusTL","radiusTR","radiusBL","radiusBR"].map((k,i)=><RangeField key={k} label={["Top left radius","Top right radius","Bottom left radius","Bottom right radius"][i]} value={style[k]} min="0" max="40" onChange={v=>updateStyle(k,v)} suffix="px" />)}</div>
        <h3 className="style-subheading">Question title</h3><div className="style-grid">
          <SelectField label="Font family" value={style.fontFamily} options={["DM Sans","Arial","Georgia","Verdana","Tahoma","Times New Roman","Manrope"]} onChange={v=>updateStyle("fontFamily",v)} />
          <SelectField label="Font style" value={style.titleStyle} options={["normal","italic","underline"]} onChange={v=>updateStyle("titleStyle",v)} />
          {[["titleTop","Margin top"],["titleRight","Margin right"],["titleBottom","Margin bottom"],["titleLeft","Margin left"]].map(([k,l])=><RangeField key={k} label={l} value={style[k]} min="0" max="40" onChange={v=>updateStyle(k,v)} suffix="px" />)}
        </div>
        <h3 className="style-subheading">Subtitle</h3><div className="style-grid">
          <SelectField label="Font family" value={style.subtitleFamily} options={["DM Sans","Arial","Georgia","Verdana","Tahoma","Times New Roman","Manrope"]} onChange={v=>updateStyle("subtitleFamily",v)} />
          <SelectField label="Font weight" value={style.subtitleWeight} options={["400","500","600","700","800"]} onChange={v=>updateStyle("subtitleWeight",v)} />
          <SelectField label="Font style" value={style.subtitleStyle} options={["normal","italic","underline"]} onChange={v=>updateStyle("subtitleStyle",v)} />
          {[["subtitleTop","Margin top"],["subtitleRight","Margin right"],["subtitleBottom","Margin bottom"],["subtitleLeft","Margin left"]].map(([k,l])=><RangeField key={k} label={l} value={style[k]} min="0" max="40" onChange={v=>updateStyle(k,v)} suffix="px" />)}
        </div>
        <h3 className="style-subheading">Option list and selected / unselected options</h3><div className="style-grid">
          <RangeField label="Bullet spacing" value={style.bulletSpacing} min="0" max="30" onChange={v=>updateStyle("bulletSpacing",v)} suffix="px" />
          {[["optionRadiusTL","Option top-left radius"],["optionRadiusTR","Option top-right radius"],["optionRadiusBL","Option bottom-left radius"],["optionRadiusBR","Option bottom-right radius"],["selectedBorderWidth","Selected border width"],["unselectedBorderWidth","Unselected border width"],["selectedSize","Selected font size"],["unselectedSize","Unselected font size"]].map(([k,l])=><RangeField key={k} label={l} value={style[k]} min="0" max="30" onChange={v=>updateStyle(k,v)} suffix="px" />)}
          <SelectField label="Selected font family" value={style.selectedFamily} options={["DM Sans","Arial","Georgia","Verdana","Tahoma","Manrope"]} onChange={v=>updateStyle("selectedFamily",v)} />
          <SelectField label="Unselected font family" value={style.unselectedFamily} options={["DM Sans","Arial","Georgia","Verdana","Tahoma","Manrope"]} onChange={v=>updateStyle("unselectedFamily",v)} />
          <SelectField label="Selected weight" value={style.selectedWeight} options={["400","500","600","700","800"]} onChange={v=>updateStyle("selectedWeight",v)} />
          <SelectField label="Unselected weight" value={style.unselectedWeight} options={["400","500","600","700","800"]} onChange={v=>updateStyle("unselectedWeight",v)} />
          <SelectField label="Selected style" value={style.selectedStyle} options={["normal","italic","underline"]} onChange={v=>updateStyle("selectedStyle",v)} />
          <SelectField label="Unselected style" value={style.unselectedStyle} options={["normal","italic","underline"]} onChange={v=>updateStyle("unselectedStyle",v)} />
          <SelectField label="Selected alignment" value={style.selectedAlign} options={["left","center","right"]} onChange={v=>updateStyle("selectedAlign",v)} />
          <SelectField label="Unselected alignment" value={style.unselectedAlign} options={["left","center","right"]} onChange={v=>updateStyle("unselectedAlign",v)} />
        </div>
        <h3 className="style-subheading">Additional comments</h3><div className="style-grid">
          <RangeField label="Border width" value={style.commentBorderWidth} min="0" max="8" onChange={v=>updateStyle("commentBorderWidth",v)} suffix="px" />
          <RangeField label="Font size" value={style.commentSize} min="9" max="20" onChange={v=>updateStyle("commentSize",v)} suffix="px" />
          <SelectField label="Font family" value={style.commentFamily} options={["DM Sans","Arial","Georgia","Verdana","Tahoma","Manrope"]} onChange={v=>updateStyle("commentFamily",v)} />
          <SelectField label="Font weight" value={style.commentWeight} options={["400","500","600","700"]} onChange={v=>updateStyle("commentWeight",v)} />
          <SelectField label="Font style" value={style.commentStyle} options={["normal","italic","underline"]} onChange={v=>updateStyle("commentStyle",v)} />
          <SelectField label="Text alignment" value={style.commentAlign} options={["left","center","right"]} onChange={v=>updateStyle("commentAlign",v)} />
        </div>
        <h3 className="style-subheading">CTA button details</h3><div className="style-grid">
          <SelectField label="Font family" value={style.buttonFamily} options={["DM Sans","Arial","Georgia","Verdana","Tahoma","Manrope"]} onChange={v=>updateStyle("buttonFamily",v)} />
          <RangeField label="Font size" value={style.buttonSize} min="9" max="20" onChange={v=>updateStyle("buttonSize",v)} suffix="px" />
          <SelectField label="Font weight" value={style.buttonWeight} options={["400","500","600","700","800"]} onChange={v=>updateStyle("buttonWeight",v)} />
          <SelectField label="Font style" value={style.buttonStyle} options={["normal","italic","underline"]} onChange={v=>updateStyle("buttonStyle",v)} />
          <RangeField label="Button width" value={style.buttonWidth} min="30" max="100" onChange={v=>updateStyle("buttonWidth",v)} suffix="%" />
          <RangeField label="Border width" value={style.buttonBorderWidth} min="0" max="8" onChange={v=>updateStyle("buttonBorderWidth",v)} suffix="px" />
          {[["buttonRadiusTL","Top-left radius"],["buttonRadiusTR","Top-right radius"],["buttonRadiusBL","Bottom-left radius"],["buttonRadiusBR","Bottom-right radius"],["buttonTop","Margin top"],["buttonRight","Margin right"],["buttonBottom","Margin bottom"],["buttonLeft","Margin left"]].map(([k,l])=><RangeField key={k} label={l} value={style[k]} min="0" max="40" onChange={v=>updateStyle(k,v)} suffix="px" />)}
        </div>
        <h3 className="style-subheading">Cross button</h3><div className="style-grid">
          <SelectField label="Cross button style" value={style.crossStyle} options={["Circle","Plain","Square","Outline"]} onChange={v=>updateStyle("crossStyle",v)} />
          <ColorField label="Stroke color" value={style.crossStroke} onChange={v=>updateStyle("crossStroke",v)} />
          <label className="field-label">Upload custom cross icon<input type="file" accept="image/png,image/jpeg,image/svg+xml" onChange={e=>{const f=e.target.files?.[0];if(f)setCrossIcon(URL.createObjectURL(f));}} /></label>
          {[["crossTop","Margin top"],["crossRight","Margin right"],["crossBottom","Margin bottom"],["crossLeft","Margin left"]].map(([k,l])=><RangeField key={k} label={l} value={style[k]} min="0" max="40" onChange={v=>updateStyle(k,v)} suffix="px" />)}
        </div>
        <h3 className="style-subheading">Thank-you page typography, media and CTA</h3><div className="style-grid">
          <RangeField label="Thank-you title font size" value={style.thankTitleSize} min="14" max="36" onChange={v=>updateStyle("thankTitleSize",v)} suffix="px" />
          <SelectField label="Thank-you title font" value={style.thankTitleFamily} options={["DM Sans","Arial","Georgia","Verdana","Tahoma","Manrope"]} onChange={v=>updateStyle("thankTitleFamily",v)} />
          <SelectField label="Thank-you title weight" value={style.thankTitleWeight} options={["400","500","600","700","800"]} onChange={v=>updateStyle("thankTitleWeight",v)} />
          <SelectField label="Thank-you title style" value={style.thankTitleStyle} options={["normal","italic","underline"]} onChange={v=>updateStyle("thankTitleStyle",v)} />
          <SelectField label="Thank-you title alignment" value={style.thankTitleAlign} options={["left","center","right"]} onChange={v=>updateStyle("thankTitleAlign",v)} />
          <RangeField label="Thank-you subtitle size" value={style.thankSubtitleSize} min="9" max="24" onChange={v=>updateStyle("thankSubtitleSize",v)} suffix="px" />
          <SelectField label="Thank-you subtitle font" value={style.thankSubtitleFamily} options={["DM Sans","Arial","Georgia","Verdana","Tahoma","Manrope"]} onChange={v=>updateStyle("thankSubtitleFamily",v)} />
          <SelectField label="Thank-you subtitle weight" value={style.thankSubtitleWeight} options={["400","500","600","700"]} onChange={v=>updateStyle("thankSubtitleWeight",v)} />
          <SelectField label="Thank-you subtitle style" value={style.thankSubtitleStyle} options={["normal","italic","underline"]} onChange={v=>updateStyle("thankSubtitleStyle",v)} />
          <SelectField label="Thank-you subtitle alignment" value={style.thankSubtitleAlign} options={["left","center","right"]} onChange={v=>updateStyle("thankSubtitleAlign",v)} />
          {[["thankTitleTop","Title margin top"],["thankTitleRight","Title margin right"],["thankTitleBottom","Title margin bottom"],["thankTitleLeft","Title margin left"],["thankSubtitleTop","Subtitle margin top"],["thankSubtitleRight","Subtitle margin right"],["thankSubtitleBottom","Subtitle margin bottom"],["thankSubtitleLeft","Subtitle margin left"],["thankImageTop","Media margin top"],["thankImageRight","Media margin right"],["thankImageBottom","Media margin bottom"],["thankImageLeft","Media margin left"]].map(([k,l])=><RangeField key={k} label={l} value={style[k]} min="0" max="40" onChange={v=>updateStyle(k,v)} suffix="px" />)}
          <ColorField label="Thank-you button text" value={style.thankButtonText} onChange={v=>updateStyle("thankButtonText",v)} />
          <ColorField label="Thank-you button background" value={style.thankButtonBg} onChange={v=>updateStyle("thankButtonBg",v)} />
          <ColorField label="Thank-you button border" value={style.thankButtonBorder} onChange={v=>updateStyle("thankButtonBorder",v)} />
          <RangeField label="Thank-you button height" value={style.thankButtonHeight} min="32" max="70" onChange={v=>updateStyle("thankButtonHeight",v)} suffix="px" />
          <RangeField label="Thank-you button width" value={style.thankButtonWidth} min="30" max="100" onChange={v=>updateStyle("thankButtonWidth",v)} suffix="%" />
          <RangeField label="Thank-you button radius" value={style.thankButtonRadius} min="0" max="30" onChange={v=>updateStyle("thankButtonRadius",v)} suffix="px" />
          {[["thankButtonRadiusTL","Button top-left radius"],["thankButtonRadiusTR","Button top-right radius"],["thankButtonRadiusBL","Button bottom-left radius"],["thankButtonRadiusBR","Button bottom-right radius"]].map(([k,l])=><RangeField key={k} label={l} value={style[k]} min="0" max="30" onChange={v=>updateStyle(k,v)} suffix="px" />)}
          <RangeField label="Thank-you button border width" value={style.thankButtonBorderWidth} min="0" max="8" onChange={v=>updateStyle("thankButtonBorderWidth",v)} suffix="px" />
          <SelectField label="Thank-you button font" value={style.thankButtonFamily} options={["DM Sans","Arial","Georgia","Verdana","Tahoma","Manrope"]} onChange={v=>updateStyle("thankButtonFamily",v)} />
          <RangeField label="Thank-you button font size" value={style.thankButtonSize} min="9" max="20" onChange={v=>updateStyle("thankButtonSize",v)} suffix="px" />
          <SelectField label="Thank-you button weight" value={style.thankButtonWeight} options={["400","500","600","700","800"]} onChange={v=>updateStyle("thankButtonWeight",v)} />
          <SelectField label="Thank-you button style" value={style.thankButtonStyle} options={["normal","italic","underline"]} onChange={v=>updateStyle("thankButtonStyle",v)} />
          <SelectField label="Thank-you button alignment" value={style.thankButtonAlign} options={["left","center","right"]} onChange={v=>updateStyle("thankButtonAlign",v)} />
          <label className="toggle-row full"><span><strong>Thank-you button full width</strong></span><input type="checkbox" checked={style.thankButtonFullWidth} onChange={e=>updateStyle("thankButtonFullWidth",e.target.checked)} /></label>
          {[["thankButtonTop","Button margin top"],["thankButtonRight","Button margin right"],["thankButtonBottom","Button margin bottom"],["thankButtonLeft","Button margin left"]].map(([k,l])=><RangeField key={k} label={l} value={style[k]} min="0" max="40" onChange={v=>updateStyle(k,v)} suffix="px" />)}
        </div>
      </section>
    </div>
  );

  const previewStyle = {
    background: style.background,
    borderRadius: `${style.radiusTL}px ${style.radiusTR}px ${style.radiusBR}px ${style.radiusBL}px`,
    "--title-color": style.titleColor,
    "--title-size": `${style.titleSize}px`,
    "--title-align": style.titleAlign,
    "--title-weight": style.titleWeight,
    "--subtitle-color": style.subtitleColor,
    "--subtitle-size": `${style.subtitleSize}px`,
    "--subtitle-align": style.subtitleAlign,
    "--option-height": `${style.optionHeight}px`,
    "--option-spacing": `${style.optionSpacing}px`,
    "--option-radius": `${style.optionRadius}px`,
    "--selected-border": style.selectedBorder,
    "--selected-text": style.selectedText,
    "--selected-bg": style.selectedBackground,
    "--unselected-border": style.unselectedBorder,
    "--unselected-text": style.unselectedText,
    "--unselected-bg": style.unselectedBackground,
    "--comment-border": style.commentBorder,
    "--comment-text": style.commentText,
    "--comment-bg": style.commentBackground,
    "--button-text": style.buttonText,
    "--button-bg": style.buttonBackground,
    "--button-border": style.buttonBorder,
    "--button-radius": `${style.buttonRadius}px`,
    "--button-height": `${style.buttonHeight}px`,
    "--font-family": style.fontFamily,
    "--title-style": style.titleStyle,
    "--subtitle-family": style.subtitleFamily,
    "--subtitle-weight": style.subtitleWeight,
    "--subtitle-style": style.subtitleStyle,
    "--selected-width": `${style.selectedBorderWidth}px`, "--unselected-width": `${style.unselectedBorderWidth}px`,
    "--selected-family": style.selectedFamily, "--unselected-family": style.unselectedFamily,
    "--selected-size": `${style.selectedSize}px`, "--unselected-size": `${style.unselectedSize}px`,
    "--selected-weight": style.selectedWeight, "--unselected-weight": style.unselectedWeight,
    "--selected-style": style.selectedStyle, "--unselected-style": style.unselectedStyle,
    "--selected-align": style.selectedAlign, "--unselected-align": style.unselectedAlign,
    "--comment-width": `${style.commentBorderWidth}px`, "--comment-family": style.commentFamily,
    "--comment-size": `${style.commentSize}px`, "--comment-weight": style.commentWeight,
    "--comment-style": style.commentStyle, "--comment-align": style.commentAlign,
    "--button-family": style.buttonFamily, "--button-size": `${style.buttonSize}px`,
    "--button-weight": style.buttonWeight, "--button-style": style.buttonStyle,
    "--button-border-width": `${style.buttonBorderWidth}px`,
  };

  return (
    <div className="app-shell">
      <header className="top-header">
        <div className="brand-mark">S</div>
        <div className="brand-copy"><strong>Survey Studio</strong><span>Campaign builder</span></div>
        <div className="header-right"><span className="live-dot" /> Live preview enabled</div>
      </header>
      <main className="workspace">
        <section className="builder-panel">
          <div className="page-intro"><div><span className="eyebrow">CAMPAIGN EDITOR</span><h1>Build your survey</h1><p>Configure your content and style. Your preview updates as you edit.</p></div><span className="draft-badge">● Unsaved draft</span></div>
          <div className="editor-tabs"><button className={activeTab === "Content" ? "active" : ""} onClick={() => setActiveTab("Content")}>✎ <span>Content</span></button><button className={activeTab === "Styling" ? "active" : ""} onClick={() => setActiveTab("Styling")}>◐ <span>Styling</span></button></div>
          <div className="editor-scroll">{activeTab === "Content" ? renderContentEditor() : renderStylingEditor()}</div>
        </section>
        <aside className="preview-panel">
          <div className="preview-heading"><div><span className="eyebrow">LIVE CANVAS</span><h2>Mobile preview</h2></div><span className="live-pill"><i /> LIVE</span></div>
          <p className="preview-caption">Changes appear here instantly</p>
          <div className="phone-frame" style={{ background: style.backdrop, boxShadow: `0 20px 45px rgba(29,31,52,${style.backdropOpacity / 100})` }}>
            <div className="phone-notch" />
            <div className="phone-screen" style={previewStyle}>
              {style.crossEnabled && <button className={`preview-close cross-${style.crossStyle.toLowerCase()}`} style={{ color: style.crossColor, background: style.crossFill, borderColor: style.crossStroke, width: style.crossSize, height: style.crossSize, margin: `${style.crossTop}px ${style.crossRight}px ${style.crossBottom}px ${style.crossLeft}px` }} onClick={resetPreview}>{crossIcon ? <img src={crossIcon} alt="Close" /> : "×"}</button>}
              <div className="preview-brand"><span className="mini-brand">S</span><span>Survey</span></div>
              {submitted ? <div className="thank-preview">
                {lottieData && <div style={{ width: style.thankImageWidth, height: style.thankImageHeight, margin: `${style.thankImageTop}px ${style.thankImageRight}px ${style.thankImageBottom}px ${style.thankImageLeft}px` }}><Lottie animationData={lottieData} loop /></div>}
                {mediaUrl && <img src={mediaUrl} alt="Thank you media" style={{ width: style.thankImageWidth, height: style.thankImageHeight, objectFit: "contain", margin: `${style.thankImageTop}px ${style.thankImageRight}px ${style.thankImageBottom}px ${style.thankImageLeft}px` }} />}
                <h2 style={{ color: style.thankTitleColor, fontFamily: style.thankTitleFamily, fontSize: style.thankTitleSize, fontWeight: style.thankTitleWeight, fontStyle: style.thankTitleStyle === "italic" ? "italic" : "normal", textDecoration: style.thankTitleStyle === "underline" ? "underline" : "none", textAlign: style.thankTitleAlign, margin: `${style.thankTitleTop}px ${style.thankTitleRight}px ${style.thankTitleBottom}px ${style.thankTitleLeft}px` }}>{thankTitle}</h2><p style={{ color: style.thankSubtitleColor, fontFamily: style.thankSubtitleFamily, fontSize: style.thankSubtitleSize, fontWeight: style.thankSubtitleWeight, fontStyle: style.thankSubtitleStyle === "italic" ? "italic" : "normal", textDecoration: style.thankSubtitleStyle === "underline" ? "underline" : "none", textAlign: style.thankSubtitleAlign, margin: `${style.thankSubtitleTop}px ${style.thankSubtitleRight}px ${style.thankSubtitleBottom}px ${style.thankSubtitleLeft}px` }}>{thankDescription}</p><button className="preview-cta" style={{ color: style.thankButtonText, background: style.thankButtonBg, borderColor: style.thankButtonBorder, borderWidth: style.thankButtonBorderWidth, height: style.thankButtonHeight, width: style.thankButtonFullWidth ? "100%" : `${style.thankButtonWidth}%`, maxWidth: "100%", borderRadius: `${style.thankButtonRadiusTL}px ${style.thankButtonRadiusTR}px ${style.thankButtonRadiusBR}px ${style.thankButtonRadiusBL}px`, fontFamily: style.thankButtonFamily, fontSize: style.thankButtonSize, fontWeight: style.thankButtonWeight, fontStyle: style.thankButtonStyle === "italic" ? "italic" : "normal", textDecoration: style.thankButtonStyle === "underline" ? "underline" : "none", alignSelf: style.thankButtonAlign === "left" ? "flex-start" : style.thankButtonAlign === "right" ? "flex-end" : "center", margin: `${style.thankButtonTop}px ${style.thankButtonRight}px ${style.thankButtonBottom}px ${style.thankButtonLeft}px` }} onClick={() => { resetPreview(); if (redirectMode === "url" && redirectUrl) window.open(redirectUrl, "_blank", "noopener,noreferrer"); }}>{thankButton}</button>
              </div> : <div className="preview-content">
                <div className="preview-progress"><span>QUESTION {Math.min(previewPage + 1, Math.max(visibleQuestions.length, 1))} OF {Math.max(visibleQuestions.length, 1)}</span><span>{Math.round(((previewPage + 1) / Math.max(visibleQuestions.length, 1)) * 100)}%</span></div>
                <div className="preview-progress-track"><span style={{ width: `${((previewPage + 1) / Math.max(visibleQuestions.length, 1)) * 100}%` }} /></div>
                {currentPreviewQuestion ? <>
                  <h2 className="preview-question-title" style={{ fontFamily: style.fontFamily, fontStyle: style.titleStyle === "italic" ? "italic" : "normal", textDecoration: style.titleStyle === "underline" ? "underline" : "none", margin: `${style.titleTop}px ${style.titleRight}px ${style.titleBottom}px ${style.titleLeft}px` }}>{currentPreviewQuestion.title}</h2><p className="preview-question-subtitle" style={{ fontFamily: style.subtitleFamily, fontWeight: style.subtitleWeight, fontStyle: style.subtitleStyle === "italic" ? "italic" : "normal", textDecoration: style.subtitleStyle === "underline" ? "underline" : "none", margin: `${style.subtitleTop}px ${style.subtitleRight}px ${style.subtitleBottom}px ${style.subtitleLeft}px` }}>{currentPreviewQuestion.description}</p>
                  <div className="preview-answer-area">
                    {currentPreviewQuestion.type === "Short Text" && <input className="preview-text-input" placeholder="Type your answer..." value={answers[currentPreviewQuestion.id] || ""} onChange={(e) => setAnswers({ ...answers, [currentPreviewQuestion.id]: e.target.value })} />}
                    {currentPreviewQuestion.type === "Long Text" && <textarea className="preview-text-input" rows="4" placeholder="Type your answer..." value={answers[currentPreviewQuestion.id] || ""} onChange={(e) => setAnswers({ ...answers, [currentPreviewQuestion.id]: e.target.value })} />}
                    {(currentPreviewQuestion.type === "Single Choice" || currentPreviewQuestion.type === "Multiple Choice") && currentPreviewQuestion.options.map((option, i) => {
                      const selected = currentPreviewQuestion.type === "Multiple Choice" ? (answers[currentPreviewQuestion.id] || []).includes(option) : answers[currentPreviewQuestion.id] === option;
                      return <button key={i} className={`preview-option ${selected ? "selected" : ""}`} style={{ minHeight: style.optionHeight, borderRadius: `${style.optionRadiusTL}px ${style.optionRadiusTR}px ${style.optionRadiusBR}px ${style.optionRadiusBL}px`, marginBottom: style.optionSpacing, borderWidth: selected ? style.selectedBorderWidth : style.unselectedBorderWidth, fontFamily: selected ? style.selectedFamily : style.unselectedFamily, fontSize: selected ? style.selectedSize : style.unselectedSize, fontWeight: selected ? style.selectedWeight : style.unselectedWeight, fontStyle: (selected ? style.selectedStyle : style.unselectedStyle) === "italic" ? "italic" : "normal", textDecoration: (selected ? style.selectedStyle : style.unselectedStyle) === "underline" ? "underline" : "none", textAlign: selected ? style.selectedAlign : style.unselectedAlign, gap: style.bulletSpacing }} onClick={() => {
                        const next = currentPreviewQuestion.type === "Multiple Choice" ? (selected ? (answers[currentPreviewQuestion.id] || []).filter((v) => v !== option) : [...(answers[currentPreviewQuestion.id] || []), option]) : option;
                        setAnswers({ ...answers, [currentPreviewQuestion.id]: next });
                      }}><span className="choice-indicator">{selected ? "✓" : currentPreviewQuestion.type === "Multiple Choice" ? "□" : "○"}</span>{option}</button>;
                    })}
                    {currentPreviewQuestion.comments && <textarea className="preview-comment" rows="3" placeholder="Additional comments..." style={{ borderWidth: style.commentBorderWidth, fontFamily: style.commentFamily, fontSize: style.commentSize, fontWeight: style.commentWeight, fontStyle: style.commentStyle === "italic" ? "italic" : "normal", textDecoration: style.commentStyle === "underline" ? "underline" : "none", textAlign: style.commentAlign }} value={comments[currentPreviewQuestion.id] || ""} onChange={(e) => setComments({ ...comments, [currentPreviewQuestion.id]: e.target.value })} />}
                  </div>
                  <div className="preview-nav" style={{ justifyContent: previewPage > 0 ? "space-between" : "flex-end" }}>
                    {previewPage > 0 && <button className="preview-back" onClick={() => setPreviewPage((p) => p - 1)}>Back</button>}
                    <button className="preview-cta" style={{ width: style.buttonFullWidth ? "100%" : `${style.buttonWidth}%`, maxWidth: "100%", borderWidth: style.buttonBorderWidth, borderRadius: `${style.buttonRadiusTL}px ${style.buttonRadiusTR}px ${style.buttonRadiusBR}px ${style.buttonRadiusBL}px`, fontFamily: style.buttonFamily, fontSize: style.buttonSize, fontWeight: style.buttonWeight, fontStyle: style.buttonStyle === "italic" ? "italic" : "normal", textDecoration: style.buttonStyle === "underline" ? "underline" : "none", alignSelf: style.buttonAlign === "left" ? "flex-start" : style.buttonAlign === "right" ? "flex-end" : "center", margin: `${style.buttonTop}px ${style.buttonRight}px ${style.buttonBottom}px ${style.buttonLeft}px` }} onClick={() => { if (isLastQuestion) submitSurvey(); else setPreviewPage((p) => Math.min(p + 1, visibleQuestions.length - 1)); }}>{isLastQuestion ? submitText : "Continue"}</button>
                  </div>
                </> : <div className="empty-preview"><div>✦</div><h3>Your survey preview</h3><p>Add a question to see it here.</p></div>}
              </div>}
              <div className="preview-footer">Powered by Survey Studio</div>
            </div>
          </div>
          <div className="preview-footnote"><span>↗</span> Preview is interactive. Try selecting an answer.</div>
        </aside>
      </main>
    </div>
  );
}

function ColorField({ label, value, onChange }) {
  return <label className="style-field"><span>{label}</span><div className="color-control"><input type="color" value={value} onChange={(e) => onChange(e.target.value)} /><code>{value}</code></div></label>;
}
function RangeField({ label, value, min, max, suffix, onChange }) {
  return <label className="style-field"><span>{label}</span><div className="range-control"><input type="range" min={min} max={max} value={value} onChange={(e) => onChange(Number(e.target.value))} /><b>{value}{suffix}</b></div></label>;
}
function SelectField({ label, value, options, onChange }) {
  return <label className="style-field"><span>{label}</span><select value={value} onChange={(e) => onChange(e.target.value)}>{options.map((option) => <option key={option}>{option}</option>)}</select></label>;
}

export default App;
