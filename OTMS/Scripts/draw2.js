
var canvas_1, ctx_1, overlay_1, ctxo_1, flag_1 = false, prevX_1 = 0, currX_1 = 0, prevY_1 = 0, currY_1 = 0, startX_rect_1, startY_rect_1, startX_1, startY_1, prevStartX_1, prevStartY_1, prevWidth_1,
    prevHeight_1, EventX_1, EventY_1, dot_flag_1 = false, pencil_draw_1 = true, rect_draw_1 = false, circle_draw_1 = false, arrow_draw_1 = false, line_draw_1 = false, eraser_draw_1 = false,
    x_draw_1 = false, undo_draw_1 = false, XFlag_1 = false, text_draw_1 = false, startX_circ_1, startY_circ_1, x_circ_1, y_circ_1, clickcnt_1 = 0, canvasarr_1 = [], texts_1 = [];
var clickarr_1 = new Array();
var cPushArray_1 = [];
var undoStep_1 = -1;
var selectedText_1 = -1;
//var cStep = -1;
/*document.getElementById('Pencil').classList.add('active');*/
var x_1 = document.getElementById("SelectedColor_1").value;
var y_1 = 2;



document.getElementById("SelectedColor_1").onchange = function () {
    x_1 = this.value;
    ctx_1.fillStyle = x_1;
    ctx_1.strokeStyle = x_1;
    ctxo_1.fillStyle = x_1;
    ctxo_1.strokeStyle = x_1;
}

function OnStrokeDDChange_1(control) {
    y_1 = control.value;
    ctx_1.lineWidth = y_1;
    ctxo_1.lineWidth = y_1;
}

function ChangeEve_1(eve) {
    switch (_onoff) {
        case 'off':
            _onoff = 'off';

            document.getElementById("can_1").style.pointerEvents = 'none';
            document.getElementById("tempcan_1").style.pointerEvents = 'none';
            break;

        default:
            _onoff = 'on';

            document.getElementById("can_1").style.pointerEvents = 'unset';
            break;
    }
    if (eve == 'Pencil') {
        pencil_draw_1 = true;
        rect_draw_1 = false;
        circle_draw_1 = false;
        arrow_draw_1 = false;
        line_draw_1 = false;
        eraser_draw_1 = false;
        x_draw_1 = false;
        undo_draw_1 = false;
        text_draw_1 = false;
        document.getElementById('Pencil_1').classList.add('active');
        document.getElementById('Rect_1').classList.remove('active');
        document.getElementById('Circle_1').classList.remove('active');
        document.getElementById('Arrow_1').classList.remove('active');
        document.getElementById('Text_1').classList.remove('active');
        document.getElementById('canvas-div_1').classList.add('d-none');
        //document.getElementById('Line').classList.remove('active');
        //document.getElementById('Eraser').classList.remove('active');
        //document.getElementById('xDraw').classList.remove('active');
        // document.getElementById('Undo').classList.remove('active');
    } else if (eve == 'Rect') {
        pencil_draw_1 = false;
        rect_draw_1 = true;
        circle_draw_1 = false;
        arrow_draw_1 = false;
        line_draw_1 = false;
        eraser_draw_1 = false;
        x_draw_1 = false;
        undo_draw_1 = false;
        text_draw_1 = false;
        document.getElementById('Pencil_1').classList.remove('active');
        document.getElementById('Rect_1').classList.add('active');
        document.getElementById('Circle_1').classList.remove('active');
        document.getElementById('Arrow_1').classList.remove('active');
        document.getElementById('Text_1').classList.remove('active');
        document.getElementById('canvas-div_1').classList.add('d-none');
        //document.getElementById('Line').classList.remove('active');
        //document.getElementById('Eraser').classList.remove('active');
        //document.getElementById('xDraw').classList.remove('active');
        // document.getElementById('Undo').classList.remove('active');
    } else if (eve == 'Circle') {
        pencil_draw_1 = false;
        rect_draw_1 = false;
        circle_draw_1 = true;
        arrow_draw_1 = false;
        line_draw_1 = false;
        eraser_draw_1 = false;
        x_draw_1 = false;
        undo_draw_1 = false;
        text_draw_1 = false;
        document.getElementById('Pencil_1').classList.remove('active');
        document.getElementById('Rect_1').classList.remove('active');
        document.getElementById('Circle_1').classList.add('active');
        document.getElementById('Arrow_1').classList.remove('active');
        document.getElementById('Text_1').classList.remove('active');
        document.getElementById('canvas-div_1').classList.add('d-none');
        //document.getElementById('Line').classList.remove('active');
        //document.getElementById('Eraser').classList.remove('active');
        //document.getElementById('xDraw').classList.remove('active');
        // document.getElementById('Undo').classList.remove('active');
    } else if (eve == 'Arrow') {
        pencil_draw_1 = false;
        rect_draw_1 = false;
        circle_draw_1 = false;
        arrow_draw_1 = true;
        line_draw_1 = false;
        eraser_draw_1 = false;
        x_draw_1 = false;
        undo_draw_1 = false;
        text_draw_1 = false;
        document.getElementById('Pencil_1').classList.remove('active');
        document.getElementById('Rect_1').classList.remove('active');
        document.getElementById('Circle_1').classList.remove('active');
        document.getElementById('Arrow_1').classList.add('active');
        document.getElementById('Text_1').classList.remove('active');
        document.getElementById('canvas-div_1').classList.add('d-none');
        //document.getElementById('Line').classList.remove('active');
        //document.getElementById('Eraser').classList.remove('active');
        //document.getElementById('xDraw').classList.remove('active');
        // document.getElementById('Undo').classList.remove('active');
    } else if (eve == 'Line') {
        pencil_draw_1 = false;
        rect_draw_1 = false;
        circle_draw_1 = false;
        arrow_draw_1 = false;
        line_draw_1 = true;
        eraser_draw_1 = false;
        x_draw_1 = false;
        undo_draw_1 = false;
        text_draw_1 = false;
        document.getElementById('Pencil_1').classList.remove('active');
        document.getElementById('Rect_1').classList.remove('active');
        document.getElementById('Circle_1').classList.remove('active');
        document.getElementById('Arrow_1').classList.remove('active');
        document.getElementById('Text_1').classList.remove('active');
        document.getElementById('canvas-div_1').classList.add('d-none');
        //document.getElementById('Line').classList.add('active');
        //document.getElementById('Eraser').classList.remove('active');
        //document.getElementById('xDraw').classList.remove('active');
        // document.getElementById('Undo').classList.remove('active');
    } else if (eve == 'Eraser') {
        pencil_draw_1 = false;
        rect_draw_1 = false;
        circle_draw_1 = false;
        arrow_draw_1 = false;
        line_draw_1 = false;
        eraser_draw_1 = true;
        x_draw_1 = false;
        undo_draw_1 = false;
        text_draw_1 = false;
        document.getElementById('Pencil_1').classList.remove('active');
        document.getElementById('Rect_1').classList.remove('active');
        document.getElementById('Circle_1').classList.remove('active');
        document.getElementById('Arrow_1').classList.remove('active');
        document.getElementById('Text_1').classList.remove('active');
        document.getElementById('canvas-div_1').classList.add('d-none');
        //document.getElementById('Line').classList.remove('active');
        //document.getElementById('Eraser').classList.add('active');
        //document.getElementById('xDraw').classList.remove('active');
        // document.getElementById('Undo').classList.remove('active');
    } else if (eve == 'xDraw') {
        pencil_draw_1 = false;
        rect_draw_1 = false;
        circle_draw_1 = false;
        arrow_draw_1 = false;
        line_draw_1 = false;
        eraser_draw_1 = false;
        x_draw_1 = true;
        undo_draw_1 = false;
        text_draw_1 = false;
        document.getElementById('Pencil_1').classList.remove('active');
        document.getElementById('Rect_1').classList.remove('active');
        document.getElementById('Circle_1').classList.remove('active');
        document.getElementById('Arrow_1').classList.remove('active');
        document.getElementById('Text_1').classList.remove('active');
        document.getElementById('canvas-div_1').classList.add('d-none');
        //document.getElementById('Line').classList.remove('active');
        //document.getElementById('Eraser').classList.remove('active');
        //document.getElementById('xDraw').classList.add('active');
        //document.getElementById('Undo').classList.remove('active');
    }
    else if (eve == 'Text') {
        pencil_draw_1 = false;
        rect_draw_1 = false;
        circle_draw_1 = false;
        arrow_draw_1 = false;
        line_draw_1 = false;
        eraser_draw_1 = false;
        x_draw_1 = false;
        undo_draw_1 = false;
        text_draw_1 = true;
        document.getElementById('Pencil_1').classList.remove('active');
        document.getElementById('Rect_1').classList.remove('active');
        document.getElementById('Circle_1').classList.remove('active');
        document.getElementById('Arrow_1').classList.remove('active');
        document.getElementById('canvas-div_1').classList.remove('d-none');
        //document.getElementById('Line').classList.remove('active');
        //document.getElementById('Eraser').classList.remove('active');
        //document.getElementById('xDraw').classList.remove('active');
        //document.getElementById('Undo').classList.remove('active');
        document.getElementById('Text_1').classList.add('active');
    }
}

function initCanvas_1() {

    canvas_1 = document.getElementById('can_1');
    overlay_1 = document.getElementById('tempcan_1');
    ctx_1 = canvas_1.getContext("2d");
    ctxo_1 = overlay_1.getContext("2d");

    overlay_1.width = document.getElementById('cont-box_1').clientWidth;
    overlay_1.height = document.getElementById('cont-box_1').clientHeight - 50;
    canvas_1.width = document.getElementById('cont-box_1').clientWidth;
    canvas_1.height = document.getElementById('cont-box_1').clientHeight - 50;
    //overlay.width = 480;
    //overlay.height = 270;
    //canvas_1.width = 480;
    //canvas_1.height = 270;
    w_1 = canvas_1.width;
    h_1 = canvas_1.height;
    cPushArray_1 = new Array();
    canvas_1.addEventListener("mousemove", function (e) {
        findxy_1('move', e, 'D')
    }, false);
    canvas_1.addEventListener("mousedown", function (e) {
        findxy_1('down', e, 'D')
    }, false);
    canvas_1.addEventListener("mouseup", function (e) {
        findxy_1('up', e, 'D')
    }, false);
    canvas_1.addEventListener("mouseout", function (e) {
        findxy_1('out', e, 'D')
    }, false);
    canvas_1.addEventListener("touchmove", function (e) {
        findxy_1('move', e, 'M')
    }, false);
    canvas_1.addEventListener("touchstart", function (e) {
        findxy_1('down', e, 'M')
    }, false);
    canvas_1.addEventListener("touchend", function (e) {
        findxy_1('up', e, 'M')
    }, false);
    canvas_1.addEventListener("touchcancel", function (e) {
        findxy_1('out', e, 'M')
    }, false);
    canvas_1.addEventListener('click', function (e) {

        if (x_draw_1) {


            startX_1 = parseInt(e.pageX - canvas_1.offsetLeft);
            startY_1 = parseInt(e.pageY - canvas_1.offsetTop);
            clickarr_1.push({ startX: startX_1, startY: startY_1 });
            drawX_1(startX_1, startY_1);
            if (clickcnt_1 > 0) {
                ctxo_1.beginPath();
                ctxo_1.moveTo(startX_1, startY_1);
                ctxo_1.lineTo(clickarr_1[clickcnt_1 - 2].startX, clickarr_1[clickcnt_1 - 2].startY);
                ctxo_1.stroke();
                ctxo_1.closePath();
                pushCanvas_1();
            }
        }
        else if (Text_1) {
            var text_1 = document.getElementById('canvas-text_1').value;
            if (text_1.trim().length > 0) {

                startX_1 = parseInt(e.pageX - canvas_1.offsetLeft);
                startY_1 = parseInt(e.pageY - canvas_1.offsetTop);
                texts_1.push({
                    text: text_1,
                    x: startX_1,
                    y: startY_1,
                    color: x_1
                });
                ctx_1.font = "20px sans-serif";
                //ctxo_1.fillText(text, startX, startY);
                for (var i = 0; i < texts_1.length; i++) {
                    var text = texts_1[i];
                    text.width = ctx_1.measureText(text_1.text).width;
                    text.height = 16;
                }
                textDraw_1();
                document.getElementById('canvas-text_1').value = '';
            }

            //var input = document.getElementById("canvas-Text");
            //input.style.top = startX+"px";
            //input.style.left = startY + "px";
        }
    })
}
function textDraw_1() {
    ctx_1.clearRect(0, 0, canvas_1.width, canvas_1.height);
    for (var i = 0; i < texts_1.length; i++) {
        var text = texts_1[i];
        ctx_1.fillStyle = text.color;
        ctx_1.fillText(text.text, text.x, text.y);
    }
}
// test if x,y is inside the bounding box of texts[textIndex]
function textHittest_1(x, y, textIndex) {
    var text = texts_1[textIndex];
    return (x >= text.x && x <= text.x + text.width && y >= text.y - text.height && y <= text.y);
}
function draw_1() {
    ctx_1.beginPath();
    ctx_1.moveTo(prevX_1, prevY_1);
    ctx_1.lineTo(currX_1, currY_1);
    //ctx_1.strokeStyle = x;
    //ctx_1.lineWidth = y;
    ctx_1.stroke();
    ctx_1.closePath();
    ctxo_1.beginPath();
    ctxo_1.moveTo(prevX_1, prevY_1);
    ctxo_1.lineTo(currX_1, currY_1);
    //ctxo_1.strokeStyle = x;
    //ctxo_1.lineWidth = y;
    ctxo_1.stroke();
    ctxo_1.closePath();

}


function erase_1() {
    ctx_1.clearRect(0, 0, canvas_1.width, canvas_1.height);
    ctxo_1.clearRect(0, 0, canvas_1.width, canvas_1.height);
    clickarr_1 = new Array();
    cPushArray_1 = new Array();
    texts_1 = [];
    clickcnt_1 = 0;
    //ctxo_1.beginPath();
    document.getElementById("canvasimg_1").style.display = "none";
}
function pushCanvas_1() {
    var dataURL = overlay_1.toDataURL();
    cPushArray_1.push(dataURL);
    undoStep_1 = cPushArray_1.length;
}
function save() {
    document.getElementById("canvasimg_1").style.border = "2px solid";
    var dataURL = overlay_1.toDataURL();
    document.getElementById("canvasimg_1").src = dataURL;
    document.getElementById("canvasimg_1").style.display = "inline";
}

function findxy_1(res, e, device) {

    if (res == 'down') {
        if (device == 'D') {
            EventX_1 = e.pageX;
            EventY_1 = e.pageY;
        } else if (device == 'M') {
            if (e.touches.length === 2) {
                document.getElementById("can_1").style.pointerEvents = 'none';
                document.getElementById("tempcan_1").style.pointerEvents = 'none';
            }
            EventX_1 = e.touches[0].pageX;
            EventY_1 = e.touches[0].pageY;
        }
        e.preventDefault();
        e.stopPropagation();
        prevX_1 = currX_1;
        prevY_1 = currY_1;
        currX_1 = EventX_1 - canvas_1.offsetLeft;
        currY_1 = EventY_1 - canvas_1.offsetTop;

        flag_1 = true;
        dot_flag_1 = true;
        if (dot_flag_1) {
            if (pencil_draw_1) {
                ctx_1.beginPath();
                //ctx_1.fillStyle = x;
                ctx_1.fillRect(currX_1, currY_1, 2, 2);
                ctxo_1.fillRect(currX_1, currY_1, 2, 2);
                ctx_1.closePath();
                //pushCanvas()
                dot_flag_1 = false;
            } else if (rect_draw_1) {

                // save the starting x/y of the rectangle
                //ctx_1.fillStyle = x;
                startX_rect_1 = parseInt(EventX_1 - canvas_1.offsetLeft);
                startY_rect_1 = parseInt(EventY_1 - canvas_1.offsetTop);

                // set a flag indicating the drag has begun
                dot_flag_1 = false;
            } else if (circle_draw_1) {
                startX_1 = parseInt(EventX_1 - canvas_1.offsetLeft);
                startY_1 = parseInt(EventY_1 - canvas_1.offsetTop);
                //points.push({x:startX,y:startY})
                dot_flag_1 = false;
            } else if (arrow_draw_1) {
                startX_1 = parseInt(EventX_1 - canvas_1.offsetLeft);
                startY_1 = parseInt(EventY_1 - canvas_1.offsetTop);
                dot_flag_1 = false;
            } else if (line_draw_1) {
                startX_1 = parseInt(EventX_1 - canvas_1.offsetLeft);
                startY_1 = parseInt(EventY_1 - canvas_1.offsetTop);
                dot_flag_1 = false;
            } else if (eraser_draw_1) {
                startX_1 = parseInt(EventX_1 - canvas_1.offsetLeft);
                startY_1 = parseInt(EventY_1 - canvas_1.offsetTop);
                dot_flag = false;
            } else if (x_draw) {
                startX_1 = parseInt(EventX - canvas_1.offsetLeft);
                startY_1 = parseInt(EventY - canvas_1.offsetTop);
                dot_flag_1 = false;
            }
            else if (Text) {
                e.preventDefault();
                startX_1 = parseInt(e.pageX - canvas_1.offsetLeft);
                startY_1 = parseInt(e.pageY - canvas_1.offsetTop);

                // Put your mousedown stuff here
                for (var i = 0; i < texts_1.length; i++) {
                    if (textHittest_1(startX_1, startY_1, i)) {
                        selectedText_1 = i;
                    }
                }
            }
        }
    }
    if (res == 'up' || res == "out") {
        if (device == 'D') {
            EventX_1 = e.pageX;
            EventY_1 = e.pageY;
        } else if (device == 'M') {
            if (e.touches.length === 2) {
                document.getElementById("can_1").style.pointerEvents = 'none';
                document.getElementById("tempcan_1").style.pointerEvents = 'none';
            }
            EventX_1 = e.changedTouches[0].pageX;
            EventY_1 = e.changedTouches[0].pageY;
        }
        flag_1 = false;
        if (res == 'up' && pencil_draw_1) {
            //ctxo_1.strokeRect(prevStartX, prevStartY, prevWidth, prevHeight);
            pushCanvas_1()
        }
        else if (res == 'up' && rect_draw_1) {
            ctxo_1.strokeRect(prevStartX_1, prevStartY_1, prevWidth_1, prevHeight_1);
            pushCanvas()
        } else if (res == 'up' && circle_draw_1) {
            ctxo_1.beginPath();
            ctxo_1.moveTo(startX_circ_1, startY_circ_1 + (y_circ_1 - startY_circ_1) / 2);
            ctxo_1.bezierCurveTo(startX_circ_1, startY_circ_1, x_circ_1, startY_circ_1, x_circ_1, startY_circ_1 + (y_circ_1 - startY_circ_1) / 2);
            ctxo_1.bezierCurveTo(x_circ_1, y_circ_1, startX_circ_1, y_circ_1, startX_circ_1, startY_circ_1 + (y_circ_1 - startY_circ_1) / 2);
            ctxo_1.closePath();
            ctxo_1.stroke();
            //cPush();
            pushCanvas_1()
        } else if (res == 'up' && arrow_draw_1) {
            // var headlen = 10; // length of head in pixels
            // var dx = tox_Arrow - startX_Arrow;
            // var dy = toy_Arrow - startY_Arrow;
            // var angle = Math.atan2(dy, dx);
            // ctxo_1.beginPath();
            // ctxo_1.moveTo(startX_Arrow, startY_Arrow);
            // ctxo_1.lineTo(tox_Arrow, toy_Arrow);
            // ctxo_1.lineTo(tox_Arrow - headlen * Math.cos(angle - Math.PI / 6), toy_Arrow - headlen * Math.sin(angle - Math.PI / 6));
            // ctxo_1.moveTo(tox_Arrow, toy_Arrow);
            // ctxo_1.lineTo(tox_Arrow - headlen * Math.cos(angle + Math.PI / 6), toy_Arrow - headlen * Math.sin(angle + Math.PI / 6));
            // ctxo_1.stroke();
            drawArrow_1(ctxo_1, startX_Arrow_1, startY_Arrow_1, tox_Arrow_1, toy_Arrow_1, y_1, x_1, 'CTXO');
            pushCanvas_1()
        } else if (res == 'up' && line_draw_1) {
            ctxo_1.beginPath();
            ctxo_1.moveTo(startX_1, startY_1);
            ctxo_1.lineTo(mouseX_1, mouseY_1);
            ctxo_1.stroke();
            pushCanvas_1()
        } else if (res == 'up' && x_draw_1 && device == 'M') {
            startX_1 = parseInt(EventX_1 - canvas_1.offsetLeft);
            startY_1 = parseInt(EventY_1 - canvas_1.offsetTop);
            clickarr_1.push({ startX: startX_1, startY: startY_1 });
            drawX_1(startX_1, startY_1);
            if (clickcnt_1 > 1) {
                ctxo_1.beginPath();
                ctxo_1.moveTo(startX_1, startY_1);
                ctxo_1.lineTo(clickarr_1[clickcnt_1 - 2].startX, clickarr_1[clickcnt_1 - 2].startY);
                ctxo_1.stroke();
                ctxo_1.closePath();
                pushCanvas_1();
            }
            // startX = parseInt(EventX - canvas_1.offsetLeft);
            // startY = parseInt(EventY - canvas_1.offsetTop);
            //ctxo_1.lineTo(mouseX, mouseY);
            //ctxo_1.stroke();
            //drawX(mouseX, mouseY);
        }
        else if (Text_1) {
            e.preventDefault();
            selectedText_1 = -1;
        }

        if (texts_1.length > 0) {
            textDraw_1();
        }
    }
    if (res == 'move') {

        if (flag_1 || x_draw_1) {
            if (device == 'D') {
                EventX_1 = e.pageX;
                EventY_1 = e.pageY;
            } else if (device == 'M') {
                if (e.touches.length === 2) {
                    document.getElementById("can_1").style.pointerEvents = 'none';
                    document.getElementById("tempcan_1").style.pointerEvents = 'none';
                }
                EventX_1 = e.touches[0].pageX;
                EventY_1 = e.touches[0].pageY;
            }
            e.preventDefault();
            e.stopPropagation();
            if (pencil_draw_1) {
                prevX_1 = currX_1;
                prevY_1 = currY_1;
                currX_1 = EventX_1 - canvas_1.offsetLeft;
                currY_1 = EventY_1 - canvas_1.offsetTop;
                draw_1();
            } else if (rect_draw_1) {


                // get the current mouse position
                mouseX_1 = parseInt(EventX_1 - canvas_1.offsetLeft);
                mouseY_1 = parseInt(EventY_1 - canvas_1.offsetTop);

                // calculate the rectangle width/height based
                // on starting vs current mouse position
                var width_rect_1 = mouseX_1 - startX_rect_1;
                var height_rect_1 = mouseY_1 - startY_rect_1;

                // clear the canvas
                ctx_1.clearRect(0, 0, canvas_1.width, canvas_1.height);

                // draw a new rect from the start position 
                // to the current mouse position
                ctx_1.strokeRect(startX_rect_1, startY_rect_1, width_rect_1, height_rect_1);

                prevStartX_1 = startX_rect_1;
                prevStartY_1 = startY_rect_1;

                prevWidth_1 = width_rect_1;
                prevHeight_1 = height_rect_1;
            } else if (circle_draw_1) {

                mouseX_1 = parseInt(EventX_1 - canvas_1.offsetLeft);
                mouseY_1 = parseInt(EventY_1 - canvas_1.offsetTop);
                drawOval_1(mouseX_1, mouseY_1);
            } else if (arrow_draw_1) {
                //var orgin = ctx_1.translate(currX, currY);
                mouseX_1 = parseInt(EventX_1 - canvas_1.offsetLeft);
                mouseY_1 = parseInt(EventY_1 - canvas_1.offsetTop);
                //drawLineArrowhead(ctx, startX, startY, mouseX, mouseY);
                drawArrow_1(ctx_1, startX_1, startY_1, mouseX_1, mouseY_1, y_1, x_1, 'CTX');
            } else if (line_draw) {
                //var orgin = ctx_1.translate(currX, currY);
                mouseX_1 = parseInt(EventX_1 - canvas_1.offsetLeft);
                mouseY_1 = parseInt(EventY_1 - canvas_1.offsetTop);
                drawLine_1();
                //drawLineArrowhead(ctx, startX, startY, mouseX, mouseY);
            } else if (eraser_draw_1) {
                mouseX_1 = parseInt(EventX_1 - canvas_1.offsetLeft);
                mouseY_1 = parseInt(EventY_1 - canvas_1.offsetTop);
                ctx_1.beginPath();
                ctxo_1.beginPath();
                ctx_1.globalCompositeOperation = "destination-out";
                ctxo_1.globalCompositeOperation = "destination-out";
                ctx_1.arc(mouseX, mouseY, 8, 0, Math.PI * 2, false);
                ctxo_1.arc(mouseX, mouseY, 8, 0, Math.PI * 2, false);
                ctx_1.fill();
                ctxo_1.fill();
                ctx_1.globalCompositeOperation = "source-over";
                ctxo_1.globalCompositeOperation = "source-over";

            } else if (x_draw_1) {
                //var orgin = ctx_1.translate(currX, currY);
                currX_1 = parseInt(EventX_1 - canvas_1.offsetLeft);
                currY_1 = parseInt(EventY_1 - canvas_1.offsetTop);
                //flag = false;
                //drawX(startX,startY)
            }
            else if (Text_1) {
                if (selectedText_1 < 0) {
                    return;
                }
                mouseX_1 = parseInt(e.pageX - canvas_1.offsetLeft);
                mouseY_1 = parseInt(e.pageY - canvas_1.offsetTop);

                // Put your mousemove stuff here
                var dx = mouseX_1 - startX_1;
                var dy = mouseY_1 - startY_1;
                startX_1 = mouseX_1;
                startY_1 = mouseY_1;

                var text = texts_1[selectedText_1];
                text.x += dx;
                text.y += dy;
                textDraw_1();
            }

        }
    }
}

//document.getElementById("can").style.pointerEvents = 'unset';
var _onoff = 'off';
drawOnOff();
function drawOnOff() {
    switch (_onoff) {
        case 'on':
            _onoff = 'off';
            document.getElementById("can_1").style.pointerEvents = 'none';
            document.getElementById("tempcan_1").style.pointerEvents = 'none';
            //Panzoom.defaultOptions.cursor = 'arrow';
            //Panzoom(elem, { disableYAxis: true })
            break;

        default:
            _onoff = 'on';

            //Panzoom.defaultOptions.cursor = 'move'
            document.getElementById("can_1").style.pointerEvents = 'unset';

            break;
    }
}

function drawOval_1(x, y) {
    ctx_1.clearRect(0, 0, canvas_1.width, canvas_1.height);
    ctx_1.beginPath();
    ctx_1.moveTo(startX_1, startY_1 + (y - startY_1) / 2);
    ctx_1.bezierCurveTo(startX_1, startY_1, x, startY_1, x, startY_1 + (y - startY_1) / 2);
    ctx_1.bezierCurveTo(x, y, startX_1, y, startX_1, startY_1 + (y - startY_1) / 2);
    ctx_1.closePath();
    ctx_1.stroke();
    startX_circ_1 = startX_1;
    startY_circ_1 = startY_1;
    x_circ_1 = x;
    y_circ_1 = y;
}

function drawLineArrowhead_1(context, fromx, fromy, tox, toy) {

    var dx = tox - fromx;
    var dy = toy - fromy;
    var headlen = 10; // length of head in pixels
    var angle = Math.atan2(dy, dx);
    context.clearRect(0, 0, canvas_1.width, canvas_1.height);
    context.clearRect(0, 0, canvas_1.width, canvas_1.height);
    context.beginPath();
    context.moveTo(fromx, fromy);
    context.lineTo(tox, toy);
    context.lineTo(tox - headlen * Math.cos(angle - Math.PI / 6), toy - headlen * Math.sin(angle - Math.PI / 6));
    context.moveTo(tox, toy);
    context.lineTo(tox - headlen * Math.cos(angle + Math.PI / 6), toy - headlen * Math.sin(angle + Math.PI / 6));
    context.stroke();
    startX_Arrow_1 = fromx;
    startY_Arrow_1 = fromy;
    tox_Arrow_1 = tox;
    toy_Arrow_1 = toy;
}

function drawLine_1() {
    ctx_1.clearRect(0, 0, canvas_1.width, canvas_1.height);
    ctx_1.beginPath();
    ctx_1.moveTo(startX_1, startY_1);
    ctx_1.lineTo(mouseX_1, mouseY_1);
    ctx_1.stroke();

}

function drawX_1(x, y) {
    ctx_1.clearRect(0, 0, canvas_1.width, canvas_1.height);
    ctx_1.beginPath();
    ctxo_1.beginPath();
    ctx_1.moveTo(x - 7, y - 7);
    ctxo_1.moveTo(x - 7, y - 7);
    ctx_1.lineTo(x + 7, y + 7);
    ctxo_1.lineTo(x + 7, y + 7);
    ctx_1.stroke();
    ctxo_1.stroke();
    ctx_1.moveTo(x + 7, y - 7);
    ctxo_1.moveTo(x + 7, y - 7);
    ctx_1.lineTo(x - 7, y + 7);
    ctxo_1.lineTo(x - 7, y + 7);
    ctx_1.stroke();
    ctxo_1.stroke();
    clickcnt_1++;

}

function Undo_1() {
    if (undoStep_1 > 0) {
        undoStep_1--;
        var undo = cPushArray_1[undoStep_1];
        ctx_1.clearRect(0, 0, w_1, h_1);
        ctxo_1.clearRect(0, 0, w_1, h_1);
        //console.log(undo);
        var img = new Image;
        img.src = undo;
        img.onload = function () {
            ctxo_1.drawImage(img, 0, 0); // Or at whatever offset you like
            //cPushArray.pop();
        };
    }
}
function Redo_1() {
    if (undoStep_1 < cPushArray_1.length - 1) {
        undoStep_1++;
        var undo = cPushArray_1[undoStep_1];
        ctx_1.clearRect(0, 0, w_1, h_1);
        ctxo_1.clearRect(0, 0, w_1, h_1);
        var img = new Image;
        img.src = undo;
        img.onload = function () {
            ctxo_1.drawImage(img, 0, 0); // Or at whatever offset you like
        };
    }
}
function drawArrow_1(ctx, fromx, fromy, tox, toy, arrowWidth, color, context) {
    var headlen = 10;
    var angle = Math.atan2(toy - fromy, tox - fromx);
    if (context == 'CTX') {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
    }

    ctx.save();
    ctx.strokeStyle = color;

    //starting path of the arrow from the start square to the end square
    //and drawing the stroke
    ctx.beginPath();
    ctx.moveTo(fromx, fromy);
    ctx.lineTo(tox, toy);
    ctx.lineWidth = arrowWidth;
    ctx.stroke();

    //starting a new path from the head of the arrow to one of the sides of
    //the point
    ctx.beginPath();
    ctx.moveTo(tox, toy);
    ctx.lineTo(tox - headlen * Math.cos(angle - Math.PI / 7), toy - headlen * Math.sin(angle - Math.PI / 7));

    //path from the side point of the arrow, to the other side point
    ctx.lineTo(tox - headlen * Math.cos(angle + Math.PI / 7), toy - headlen * Math.sin(angle + Math.PI / 7));

    //path from the side point back to the tip of the arrow, and then
    //again to the opposite side point
    ctx.lineTo(tox, toy);
    ctx.lineTo(tox - headlen * Math.cos(angle - Math.PI / 7),
        toy - headlen * Math.sin(angle - Math.PI / 7));

    //draws the paths created above
    ctx.stroke();
    ctx.restore();
    startX_Arrow_1 = fromx;
    startY_Arrow_1 = fromy;
    tox_Arrow_1 = tox;
    toy_Arrow_1= toy;
}

document.addEventListener('DOMContentLoaded', function () {
    //initCanvas();
});