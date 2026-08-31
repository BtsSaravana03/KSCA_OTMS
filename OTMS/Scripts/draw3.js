
var canvas_2, ctx_2, overlay_2, ctxo_2, flag_2 = false, prevX_2 = 0, currX_2 = 0, prevY_2 = 0, currY_2 = 0, startX_rect_2, startY_rect_2, startX_2, startY_2, prevStartX_2, prevStartY_2, prevWidth_2,
    prevHeight_2, EventX_2, EventY_2, dot_flag_2 = false, pencil_draw_2 = true, rect_draw_2 = false, circle_draw_2 = false, arrow_draw_2 = false, line_draw_2 = false, eraser_draw_2 = false,
    x_draw_2 = false, undo_draw_2 = false, XFlag_2 = false, text_draw_2 = false, startX_circ_2, startY_circ_2, x_circ_2, y_circ_2, clickcnt_2 = 0, canvasarr_2 = [], texts_2 = [];
var clickarr_2 = new Array();
var cPushArray_2 = [];
var undoStep_2 = -1;
var selectedText_2 = -1;
//var cStep = -1;
/*document.getElementById('Pencil').classList.add('active');*/
var x_2 = document.getElementById("SelectedColor_2").value;
var y_2 = 2;



document.getElementById("SelectedColor_2").onchange = function () {
    x_2 = this.value;
    ctx_2.fillStyle = x_2;
    ctx_2.strokeStyle = x_2;
    ctxo_2.fillStyle = x_2;
    ctxo_2.strokeStyle = x_2;
}

function OnStrokeDDChange_2(control) {
    y_2 = control.value;
    ctx_2.lineWidth = y_2;
    ctxo_2.lineWidth = y_2;
}

function ChangeEve_2(eve) {
    switch (_onoff) {
        case 'off':
            _onoff = 'off';

            document.getElementById("can_2").style.pointerEvents = 'none';
            document.getElementById("tempcan_2").style.pointerEvents = 'none';
            break;

        default:
            _onoff = 'on';

            document.getElementById("can_2").style.pointerEvents = 'unset';
            break;
    }
    if (eve == 'Pencil') {
        pencil_draw_2 = true;
        rect_draw_2 = false;
        circle_draw_2 = false;
        arrow_draw_2 = false;
        line_draw_2 = false;
        eraser_draw_2 = false;
        x_draw_2 = false;
        undo_draw_2 = false;
        text_draw_2 = false;
        document.getElementById('Pencil_2').classList.add('active');
        document.getElementById('Rect_2').classList.remove('active');
        document.getElementById('Circle_2').classList.remove('active');
        document.getElementById('Arrow_2').classList.remove('active');
        document.getElementById('Text_2').classList.remove('active');
        document.getElementById('canvas-div_2').classList.add('d-none');
        //document.getElementById('Line').classList.remove('active');
        //document.getElementById('Eraser').classList.remove('active');
        //document.getElementById('xDraw').classList.remove('active');
        // document.getElementById('Undo').classList.remove('active');
    } else if (eve == 'Rect') {
        pencil_draw_2 = false;
        rect_draw_2 = true;
        circle_draw_2 = false;
        arrow_draw_2 = false;
        line_draw_2 = false;
        eraser_draw_2 = false;
        x_draw_2 = false;
        undo_draw_2 = false;
        text_draw_2 = false;
        document.getElementById('Pencil_2').classList.remove('active');
        document.getElementById('Rect_2').classList.add('active');
        document.getElementById('Circle_2').classList.remove('active');
        document.getElementById('Arrow_2').classList.remove('active');
        document.getElementById('Text_2').classList.remove('active');
        document.getElementById('canvas-div_2').classList.add('d-none');
        //document.getElementById('Line').classList.remove('active');
        //document.getElementById('Eraser').classList.remove('active');
        //document.getElementById('xDraw').classList.remove('active');
        // document.getElementById('Undo').classList.remove('active');
    } else if (eve == 'Circle') {
        pencil_draw_2 = false;
        rect_draw_2 = false;
        circle_draw_2 = true;
        arrow_draw_2 = false;
        line_draw_2 = false;
        eraser_draw_2 = false;
        x_draw_2 = false;
        undo_draw_2 = false;
        text_draw_2 = false;
        document.getElementById('Pencil_2').classList.remove('active');
        document.getElementById('Rect_2').classList.remove('active');
        document.getElementById('Circle_2').classList.add('active');
        document.getElementById('Arrow_2').classList.remove('active');
        document.getElementById('Text_2').classList.remove('active');
        document.getElementById('canvas-div_2').classList.add('d-none');
        //document.getElementById('Line').classList.remove('active');
        //document.getElementById('Eraser').classList.remove('active');
        //document.getElementById('xDraw').classList.remove('active');
        // document.getElementById('Undo').classList.remove('active');
    } else if (eve == 'Arrow') {
        pencil_draw_2 = false;
        rect_draw_2 = false;
        circle_draw_2 = false;
        arrow_draw_2 = true;
        line_draw_2 = false;
        eraser_draw_2 = false;
        x_draw_2 = false;
        undo_draw_2 = false;
        text_draw_2 = false;
        document.getElementById('Pencil_2').classList.remove('active');
        document.getElementById('Rect_2').classList.remove('active');
        document.getElementById('Circle_2').classList.remove('active');
        document.getElementById('Arrow_2').classList.add('active');
        document.getElementById('Text_2').classList.remove('active');
        document.getElementById('canvas-div_2').classList.add('d-none');
        //document.getElementById('Line').classList.remove('active');
        //document.getElementById('Eraser').classList.remove('active');
        //document.getElementById('xDraw').classList.remove('active');
        // document.getElementById('Undo').classList.remove('active');
    } else if (eve == 'Line') {
        pencil_draw_2 = false;
        rect_draw_2 = false;
        circle_draw_2 = false;
        arrow_draw_2 = false;
        line_draw_2 = true;
        eraser_draw_2 = false;
        x_draw_2 = false;
        undo_draw_2 = false;
        text_draw_2 = false;
        document.getElementById('Pencil_2').classList.remove('active');
        document.getElementById('Rect_2').classList.remove('active');
        document.getElementById('Circle_2').classList.remove('active');
        document.getElementById('Arrow_2').classList.remove('active');
        document.getElementById('Text_2').classList.remove('active');
        document.getElementById('canvas-div_2').classList.add('d-none');
        //document.getElementById('Line').classList.add('active');
        //document.getElementById('Eraser').classList.remove('active');
        //document.getElementById('xDraw').classList.remove('active');
        // document.getElementById('Undo').classList.remove('active');
    } else if (eve == 'Eraser') {
        pencil_draw_2 = false;
        rect_draw_2 = false;
        circle_draw_2 = false;
        arrow_draw_2 = false;
        line_draw_2 = false;
        eraser_draw_2 = true;
        x_draw_2 = false;
        undo_draw_2 = false;
        text_draw_2 = false;
        document.getElementById('Pencil_2').classList.remove('active');
        document.getElementById('Rect_2').classList.remove('active');
        document.getElementById('Circle_2').classList.remove('active');
        document.getElementById('Arrow_2').classList.remove('active');
        document.getElementById('Text_2').classList.remove('active');
        document.getElementById('canvas-div_2').classList.add('d-none');
        //document.getElementById('Line').classList.remove('active');
        //document.getElementById('Eraser').classList.add('active');
        //document.getElementById('xDraw').classList.remove('active');
        // document.getElementById('Undo').classList.remove('active');
    } else if (eve == 'xDraw') {
        pencil_draw_2 = false;
        rect_draw_2 = false;
        circle_draw_2 = false;
        arrow_draw_2 = false;
        line_draw_2 = false;
        eraser_draw_2 = false;
        x_draw_2 = true;
        undo_draw_2 = false;
        text_draw_2 = false;
        document.getElementById('Pencil_2').classList.remove('active');
        document.getElementById('Rect_2').classList.remove('active');
        document.getElementById('Circle_2').classList.remove('active');
        document.getElementById('Arrow_2').classList.remove('active');
        document.getElementById('Text_2').classList.remove('active');
        document.getElementById('canvas-div_2').classList.add('d-none');
        //document.getElementById('Line').classList.remove('active');
        //document.getElementById('Eraser').classList.remove('active');
        //document.getElementById('xDraw').classList.add('active');
        //document.getElementById('Undo').classList.remove('active');
    }
    else if (eve == 'Text') {
        pencil_draw_2 = false;
        rect_draw_2 = false;
        circle_draw_2 = false;
        arrow_draw_2 = false;
        line_draw_2 = false;
        eraser_draw_2 = false;
        x_draw_2 = false;
        undo_draw_2 = false;
        text_draw_2 = true;
        document.getElementById('Pencil_2').classList.remove('active');
        document.getElementById('Rect_2').classList.remove('active');
        document.getElementById('Circle_2').classList.remove('active');
        document.getElementById('Arrow_2').classList.remove('active');
        document.getElementById('canvas-div_2').classList.remove('d-none');
        //document.getElementById('Line').classList.remove('active');
        //document.getElementById('Eraser').classList.remove('active');
        //document.getElementById('xDraw').classList.remove('active');
        //document.getElementById('Undo').classList.remove('active');
        document.getElementById('Text_2').classList.add('active');
    }
}

function initCanvas_2() {

    canvas_2 = document.getElementById('can_2');
    overlay_2 = document.getElementById('tempcan_2');
    ctx_2 = canvas_2.getContext("2d");
    ctxo_2 = overlay_2.getContext("2d");

    overlay_2.width = document.getElementById('cont-box_2').clientWidth;
    overlay_2.height = document.getElementById('cont-box_2').clientHeight - 50;
    canvas_2.width = document.getElementById('cont-box_2').clientWidth;
    canvas_2.height = document.getElementById('cont-box_2').clientHeight - 50;
    //overlay.width = 480;
    //overlay.height = 270;
    //canvas_2.width = 480;
    //canvas_2.height = 270;
    w_2 = canvas_2.width;
    h_2 = canvas_2.height;
    cPushArray_2 = new Array();
    canvas_2.addEventListener("mousemove", function (e) {
        findxy_2('move', e, 'D')
    }, false);
    canvas_2.addEventListener("mousedown", function (e) {
        findxy_2('down', e, 'D')
    }, false);
    canvas_2.addEventListener("mouseup", function (e) {
        findxy_2('up', e, 'D')
    }, false);
    canvas_2.addEventListener("mouseout", function (e) {
        findxy_2('out', e, 'D')
    }, false);
    canvas_2.addEventListener("touchmove", function (e) {
        findxy_2('move', e, 'M')
    }, false);
    canvas_2.addEventListener("touchstart", function (e) {
        findxy_2('down', e, 'M')
    }, false);
    canvas_2.addEventListener("touchend", function (e) {
        findxy_2('up', e, 'M')
    }, false);
    canvas_2.addEventListener("touchcancel", function (e) {
        findxy_2('out', e, 'M')
    }, false);
    canvas_2.addEventListener('click', function (e) {

        if (x_draw_2) {


            startX_2 = parseInt(e.pageX - canvas_2.offsetLeft);
            startY_2 = parseInt(e.pageY - canvas_2.offsetTop);
            clickarr_2.push({ startX: startX_2, startY: startY_2 });
            drawX_2(startX_2, startY_2);
            if (clickcnt_2 > 0) {
                ctxo_2.beginPath();
                ctxo_2.moveTo(startX_2, startY_2);
                ctxo_2.lineTo(clickarr_2[clickcnt_2 - 2].startX, clickarr_2[clickcnt_2 - 2].startY);
                ctxo_2.stroke();
                ctxo_2.closePath();
                pushCanvas_2();
            }
        }
        else if (Text_2) {
            var text_2 = document.getElementById('canvas-text_2').value;
            if (text_2.trim().length > 0) {

                startX_2 = parseInt(e.pageX - canvas_2.offsetLeft);
                startY_2 = parseInt(e.pageY - canvas_2.offsetTop);
                texts_2.push({
                    text: text_2,
                    x: startX_2,
                    y: startY_2,
                    color: x_2
                });
                ctx_2.font = "20px sans-serif";
                //ctxo_2.fillText(text, startX, startY);
                for (var i = 0; i < texts_2.length; i++) {
                    var text = texts_2[i];
                    text.width = ctx_2.measureText(text_2.text).width;
                    text.height = 16;
                }
                textDraw_2();
                document.getElementById('canvas-text_2').value = '';
            }

            //var input = document.getElementById("canvas-Text");
            //input.style.top = startX+"px";
            //input.style.left = startY + "px";
        }
    })
}
function textDraw_2() {
    ctx_2.clearRect(0, 0, canvas_2.width, canvas_2.height);
    for (var i = 0; i < texts_2.length; i++) {
        var text = texts_2[i];
        ctx_2.fillStyle = text.color;
        ctx_2.fillText(text.text, text.x, text.y);
    }
}
// test if x,y is inside the bounding box of texts[textIndex]
function textHittest_2(x, y, textIndex) {
    var text = texts_2[textIndex];
    return (x >= text.x && x <= text.x + text.width && y >= text.y - text.height && y <= text.y);
}
function draw_2() {
    ctx_2.beginPath();
    ctx_2.moveTo(prevX_2, prevY_2);
    ctx_2.lineTo(currX_2, currY_2);
    //ctx_2.strokeStyle = x;
    //ctx_2.lineWidth = y;
    ctx_2.stroke();
    ctx_2.closePath();
    ctxo_2.beginPath();
    ctxo_2.moveTo(prevX_2, prevY_2);
    ctxo_2.lineTo(currX_2, currY_2);
    //ctxo_2.strokeStyle = x;
    //ctxo_2.lineWidth = y;
    ctxo_2.stroke();
    ctxo_2.closePath();

}


function erase_2() {
    ctx_2.clearRect(0, 0, canvas_2.width, canvas_2.height);
    ctxo_2.clearRect(0, 0, canvas_2.width, canvas_2.height);
    clickarr_2 = new Array();
    cPushArray_2 = new Array();
    texts_2 = [];
    clickcnt_2 = 0;
    //ctxo_2.beginPath();
    document.getElementById("canvasimg_2").style.display = "none";
}
function pushCanvas_2() {
    var dataURL = overlay_2.toDataURL();
    cPushArray_2.push(dataURL);
    undoStep_2 = cPushArray_2.length;
}
function save() {
    document.getElementById("canvasimg_2").style.border = "2px solid";
    var dataURL = overlay_2.toDataURL();
    document.getElementById("canvasimg_2").src = dataURL;
    document.getElementById("canvasimg_2").style.display = "inline";
}

function findxy_2(res, e, device) {

    if (res == 'down') {
        if (device == 'D') {
            EventX_2 = e.pageX;
            EventY_2 = e.pageY;
        } else if (device == 'M') {
            if (e.touches.length === 2) {
                document.getElementById("can_2").style.pointerEvents = 'none';
                document.getElementById("tempcan_2").style.pointerEvents = 'none';
            }
            EventX_2 = e.touches[0].pageX;
            EventY_2 = e.touches[0].pageY;
        }
        e.preventDefault();
        e.stopPropagation();
        prevX_2 = currX_2;
        prevY_2 = currY_2;
        currX_2 = EventX_2 - canvas_2.offsetLeft;
        currY_2 = EventY_2 - canvas_2.offsetTop;

        flag_2 = true;
        dot_flag_2 = true;
        if (dot_flag_2) {
            if (pencil_draw_2) {
                ctx_2.beginPath();
                //ctx_2.fillStyle = x;
                ctx_2.fillRect(currX_2, currY_2, 2, 2);
                ctxo_2.fillRect(currX_2, currY_2, 2, 2);
                ctx_2.closePath();
                //pushCanvas()
                dot_flag_2 = false;
            } else if (rect_draw_2) {

                // save the starting x/y of the rectangle
                //ctx_2.fillStyle = x;
                startX_rect_2 = parseInt(EventX_2 - canvas_2.offsetLeft);
                startY_rect_2 = parseInt(EventY_2 - canvas_2.offsetTop);

                // set a flag indicating the drag has begun
                dot_flag_2 = false;
            } else if (circle_draw_2) {
                startX_2 = parseInt(EventX_2 - canvas_2.offsetLeft);
                startY_2 = parseInt(EventY_2 - canvas_2.offsetTop);
                //points.push({x:startX,y:startY})
                dot_flag_2 = false;
            } else if (arrow_draw_2) {
                startX_2 = parseInt(EventX_2 - canvas_2.offsetLeft);
                startY_2 = parseInt(EventY_2 - canvas_2.offsetTop);
                dot_flag_2 = false;
            } else if (line_draw_2) {
                startX_2 = parseInt(EventX_2 - canvas_2.offsetLeft);
                startY_2 = parseInt(EventY_2 - canvas_2.offsetTop);
                dot_flag_2 = false;
            } else if (eraser_draw_2) {
                startX_2 = parseInt(EventX_2 - canvas_2.offsetLeft);
                startY_2 = parseInt(EventY_2 - canvas_2.offsetTop);
                dot_flag = false;
            } else if (x_draw) {
                startX_2 = parseInt(EventX - canvas_2.offsetLeft);
                startY_2 = parseInt(EventY - canvas_2.offsetTop);
                dot_flag_2 = false;
            }
            else if (Text) {
                e.preventDefault();
                startX_2 = parseInt(e.pageX - canvas_2.offsetLeft);
                startY_2 = parseInt(e.pageY - canvas_2.offsetTop);

                // Put your mousedown stuff here
                for (var i = 0; i < texts_2.length; i++) {
                    if (textHittest_2(startX_2, startY_2, i)) {
                        selectedText_2 = i;
                    }
                }
            }
        }
    }
    if (res == 'up' || res == "out") {
        if (device == 'D') {
            EventX_2 = e.pageX;
            EventY_2 = e.pageY;
        } else if (device == 'M') {
            if (e.touches.length === 2) {
                document.getElementById("can_2").style.pointerEvents = 'none';
                document.getElementById("tempcan_2").style.pointerEvents = 'none';
            }
            EventX_2 = e.changedTouches[0].pageX;
            EventY_2 = e.changedTouches[0].pageY;
        }
        flag_2 = false;
        if (res == 'up' && pencil_draw_2) {
            //ctxo_2.strokeRect(prevStartX, prevStartY, prevWidth, prevHeight);
            pushCanvas_2()
        }
        else if (res == 'up' && rect_draw_2) {
            ctxo_2.strokeRect(prevStartX_2, prevStartY_2, prevWidth_2, prevHeight_2);
            pushCanvas()
        } else if (res == 'up' && circle_draw_2) {
            ctxo_2.beginPath();
            ctxo_2.moveTo(startX_circ_2, startY_circ_2 + (y_circ_2 - startY_circ_2) / 2);
            ctxo_2.bezierCurveTo(startX_circ_2, startY_circ_2, x_circ_2, startY_circ_2, x_circ_2, startY_circ_2 + (y_circ_2 - startY_circ_2) / 2);
            ctxo_2.bezierCurveTo(x_circ_2, y_circ_2, startX_circ_2, y_circ_2, startX_circ_2, startY_circ_2 + (y_circ_2 - startY_circ_2) / 2);
            ctxo_2.closePath();
            ctxo_2.stroke();
            //cPush();
            pushCanvas_2()
        } else if (res == 'up' && arrow_draw_2) {
            // var headlen = 10; // length of head in pixels
            // var dx = tox_Arrow - startX_Arrow;
            // var dy = toy_Arrow - startY_Arrow;
            // var angle = Math.atan2(dy, dx);
            // ctxo_2.beginPath();
            // ctxo_2.moveTo(startX_Arrow, startY_Arrow);
            // ctxo_2.lineTo(tox_Arrow, toy_Arrow);
            // ctxo_2.lineTo(tox_Arrow - headlen * Math.cos(angle - Math.PI / 6), toy_Arrow - headlen * Math.sin(angle - Math.PI / 6));
            // ctxo_2.moveTo(tox_Arrow, toy_Arrow);
            // ctxo_2.lineTo(tox_Arrow - headlen * Math.cos(angle + Math.PI / 6), toy_Arrow - headlen * Math.sin(angle + Math.PI / 6));
            // ctxo_2.stroke();
            drawArrow_2(ctxo_2, startX_Arrow_2, startY_Arrow_2, tox_Arrow_2, toy_Arrow_2, y_2, x_2, 'CTXO');
            pushCanvas_2()
        } else if (res == 'up' && line_draw_2) {
            ctxo_2.beginPath();
            ctxo_2.moveTo(startX_2, startY_2);
            ctxo_2.lineTo(mouseX_2, mouseY_2);
            ctxo_2.stroke();
            pushCanvas_2()
        } else if (res == 'up' && x_draw_2 && device == 'M') {
            startX_2 = parseInt(EventX_2 - canvas_2.offsetLeft);
            startY_2 = parseInt(EventY_2 - canvas_2.offsetTop);
            clickarr_2.push({ startX: startX_2, startY: startY_2 });
            drawX_2(startX_2, startY_2);
            if (clickcnt_2 > 1) {
                ctxo_2.beginPath();
                ctxo_2.moveTo(startX_2, startY_2);
                ctxo_2.lineTo(clickarr_2[clickcnt_2 - 2].startX, clickarr_2[clickcnt_2 - 2].startY);
                ctxo_2.stroke();
                ctxo_2.closePath();
                pushCanvas_2();
            }
            // startX = parseInt(EventX - canvas_2.offsetLeft);
            // startY = parseInt(EventY - canvas_2.offsetTop);
            //ctxo_2.lineTo(mouseX, mouseY);
            //ctxo_2.stroke();
            //drawX(mouseX, mouseY);
        }
        else if (Text_2) {
            e.preventDefault();
            selectedText_2 = -1;
        }

        if (texts_2.length > 0) {
            textDraw_2();
        }
    }
    if (res == 'move') {

        if (flag_2 || x_draw_2) {
            if (device == 'D') {
                EventX_2 = e.pageX;
                EventY_2 = e.pageY;
            } else if (device == 'M') {
                if (e.touches.length === 2) {
                    document.getElementById("can_2").style.pointerEvents = 'none';
                    document.getElementById("tempcan_2").style.pointerEvents = 'none';
                }
                EventX_2 = e.touches[0].pageX;
                EventY_2 = e.touches[0].pageY;
            }
            e.preventDefault();
            e.stopPropagation();
            if (pencil_draw_2) {
                prevX_2 = currX_2;
                prevY_2 = currY_2;
                currX_2 = EventX_2 - canvas_2.offsetLeft;
                currY_2 = EventY_2 - canvas_2.offsetTop;
                draw_2();
            } else if (rect_draw_2) {


                // get the current mouse position
                mouseX_2 = parseInt(EventX_2 - canvas_2.offsetLeft);
                mouseY_2 = parseInt(EventY_2 - canvas_2.offsetTop);

                // calculate the rectangle width/height based
                // on starting vs current mouse position
                var width_rect_2 = mouseX_2 - startX_rect_2;
                var height_rect_2 = mouseY_2 - startY_rect_2;

                // clear the canvas
                ctx_2.clearRect(0, 0, canvas_2.width, canvas_2.height);

                // draw a new rect from the start position 
                // to the current mouse position
                ctx_2.strokeRect(startX_rect_2, startY_rect_2, width_rect_2, height_rect_2);

                prevStartX_2 = startX_rect_2;
                prevStartY_2 = startY_rect_2;

                prevWidth_2 = width_rect_2;
                prevHeight_2 = height_rect_2;
            } else if (circle_draw_2) {

                mouseX_2 = parseInt(EventX_2 - canvas_2.offsetLeft);
                mouseY_2 = parseInt(EventY_2 - canvas_2.offsetTop);
                drawOval_2(mouseX_2, mouseY_2);
            } else if (arrow_draw_2) {
                //var orgin = ctx_2.translate(currX, currY);
                mouseX_2 = parseInt(EventX_2 - canvas_2.offsetLeft);
                mouseY_2 = parseInt(EventY_2 - canvas_2.offsetTop);
                //drawLineArrowhead(ctx, startX, startY, mouseX, mouseY);
                drawArrow_2(ctx_2, startX_2, startY_2, mouseX_2, mouseY_2, y_2, x_2, 'CTX');
            } else if (line_draw) {
                //var orgin = ctx_2.translate(currX, currY);
                mouseX_2 = parseInt(EventX_2 - canvas_2.offsetLeft);
                mouseY_2 = parseInt(EventY_2 - canvas_2.offsetTop);
                drawLine_2();
                //drawLineArrowhead(ctx, startX, startY, mouseX, mouseY);
            } else if (eraser_draw_2) {
                mouseX_2 = parseInt(EventX_2 - canvas_2.offsetLeft);
                mouseY_2 = parseInt(EventY_2 - canvas_2.offsetTop);
                ctx_2.beginPath();
                ctxo_2.beginPath();
                ctx_2.globalCompositeOperation = "destination-out";
                ctxo_2.globalCompositeOperation = "destination-out";
                ctx_2.arc(mouseX, mouseY, 8, 0, Math.PI * 2, false);
                ctxo_2.arc(mouseX, mouseY, 8, 0, Math.PI * 2, false);
                ctx_2.fill();
                ctxo_2.fill();
                ctx_2.globalCompositeOperation = "source-over";
                ctxo_2.globalCompositeOperation = "source-over";

            } else if (x_draw_2) {
                //var orgin = ctx_2.translate(currX, currY);
                currX_2 = parseInt(EventX_2 - canvas_2.offsetLeft);
                currY_2 = parseInt(EventY_2 - canvas_2.offsetTop);
                //flag = false;
                //drawX(startX,startY)
            }
            else if (Text_2) {
                if (selectedText_2 < 0) {
                    return;
                }
                mouseX_2 = parseInt(e.pageX - canvas_2.offsetLeft);
                mouseY_2 = parseInt(e.pageY - canvas_2.offsetTop);

                // Put your mousemove stuff here
                var dx = mouseX_2 - startX_2;
                var dy = mouseY_2 - startY_2;
                startX_2 = mouseX_2;
                startY_2 = mouseY_2;

                var text = texts_2[selectedText_2];
                text.x += dx;
                text.y += dy;
                textDraw_2();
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
            document.getElementById("can_2").style.pointerEvents = 'none';
            document.getElementById("tempcan_2").style.pointerEvents = 'none';
            //Panzoom.defaultOptions.cursor = 'arrow';
            //Panzoom(elem, { disableYAxis: true })
            break;

        default:
            _onoff = 'on';

            //Panzoom.defaultOptions.cursor = 'move'
            document.getElementById("can_2").style.pointerEvents = 'unset';

            break;
    }
}

function drawOval_2(x, y) {
    ctx_2.clearRect(0, 0, canvas_2.width, canvas_2.height);
    ctx_2.beginPath();
    ctx_2.moveTo(startX_2, startY_2 + (y - startY_2) / 2);
    ctx_2.bezierCurveTo(startX_2, startY_2, x, startY_2, x, startY_2 + (y - startY_2) / 2);
    ctx_2.bezierCurveTo(x, y, startX_2, y, startX_2, startY_2 + (y - startY_2) / 2);
    ctx_2.closePath();
    ctx_2.stroke();
    startX_circ_2 = startX_2;
    startY_circ_2 = startY_2;
    x_circ_2 = x;
    y_circ_2 = y;
}

function drawLineArrowhead_2(context, fromx, fromy, tox, toy) {

    var dx = tox - fromx;
    var dy = toy - fromy;
    var headlen = 10; // length of head in pixels
    var angle = Math.atan2(dy, dx);
    context.clearRect(0, 0, canvas_2.width, canvas_2.height);
    context.clearRect(0, 0, canvas_2.width, canvas_2.height);
    context.beginPath();
    context.moveTo(fromx, fromy);
    context.lineTo(tox, toy);
    context.lineTo(tox - headlen * Math.cos(angle - Math.PI / 6), toy - headlen * Math.sin(angle - Math.PI / 6));
    context.moveTo(tox, toy);
    context.lineTo(tox - headlen * Math.cos(angle + Math.PI / 6), toy - headlen * Math.sin(angle + Math.PI / 6));
    context.stroke();
    startX_Arrow_2 = fromx;
    startY_Arrow_2 = fromy;
    tox_Arrow_2 = tox;
    toy_Arrow_2 = toy;
}

function drawLine_2() {
    ctx_2.clearRect(0, 0, canvas_2.width, canvas_2.height);
    ctx_2.beginPath();
    ctx_2.moveTo(startX_2, startY_2);
    ctx_2.lineTo(mouseX_2, mouseY_2);
    ctx_2.stroke();

}

function drawX_2(x, y) {
    ctx_2.clearRect(0, 0, canvas_2.width, canvas_2.height);
    ctx_2.beginPath();
    ctxo_2.beginPath();
    ctx_2.moveTo(x - 7, y - 7);
    ctxo_2.moveTo(x - 7, y - 7);
    ctx_2.lineTo(x + 7, y + 7);
    ctxo_2.lineTo(x + 7, y + 7);
    ctx_2.stroke();
    ctxo_2.stroke();
    ctx_2.moveTo(x + 7, y - 7);
    ctxo_2.moveTo(x + 7, y - 7);
    ctx_2.lineTo(x - 7, y + 7);
    ctxo_2.lineTo(x - 7, y + 7);
    ctx_2.stroke();
    ctxo_2.stroke();
    clickcnt_2++;

}

function Undo_2() {
    if (undoStep_2 > 0) {
        undoStep_2--;
        var undo = cPushArray_2[undoStep_2];
        ctx_2.clearRect(0, 0, w_2, h_2);
        ctxo_2.clearRect(0, 0, w_2, h_2);
        //console.log(undo);
        var img = new Image;
        img.src = undo;
        img.onload = function () {
            ctxo_2.drawImage(img, 0, 0); // Or at whatever offset you like
            //cPushArray.pop();
        };
    }
}
function Redo_2() {
    if (undoStep_2 < cPushArray_2.length - 1) {
        undoStep_2++;
        var undo = cPushArray_2[undoStep_2];
        ctx_2.clearRect(0, 0, w_2, h_2);
        ctxo_2.clearRect(0, 0, w_2, h_2);
        var img = new Image;
        img.src = undo;
        img.onload = function () {
            ctxo_2.drawImage(img, 0, 0); // Or at whatever offset you like
        };
    }
}
function drawArrow_2(ctx, fromx, fromy, tox, toy, arrowWidth, color, context) {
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
    startX_Arrow_2 = fromx;
    startY_Arrow_2 = fromy;
    tox_Arrow_2 = tox;
    toy_Arrow_2 = toy;
}

document.addEventListener('DOMContentLoaded', function () {
    //initCanvas();
});