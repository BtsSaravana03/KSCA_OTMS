
var canvas, ctx, overlay, ctxo, flag = false, prevX = 0, currX = 0, prevY = 0, currY = 0, startX_rect, startY_rect, startX, startY, prevStartX, prevStartY, prevWidth,
    prevHeight, EventX, EventY, dot_flag = false, pencil_draw = true, rect_draw = false, circle_draw = false, arrow_draw = false, line_draw = false, eraser_draw = false,
    x_draw = false, undo_draw = false, XFlag = false, text_draw = false, startX_circ, startY_circ, x_circ, y_circ, clickcnt = 0, canvasarr = [], texts = [];
var clickarr = new Array();
var cPushArray = [];
var undoStep = -1;
var selectedText = -1;
//var cStep = -1;
/*document.getElementById('Pencil').classList.add('active');*/
var x = document.getElementById("SelectedColor").value;
y = 2;



document.getElementById("SelectedColor").onchange = function () {
    x = this.value;
    ctx.fillStyle = x;
    ctx.strokeStyle = x;
    ctxo.fillStyle = x;
    ctxo.strokeStyle = x;
}

function OnStrokeDDChange(control) {
    y = control.value;
    ctx.lineWidth = y;
    ctxo.lineWidth = y;
}

function ChangeEve(eve) {
    switch (_onoff) {
        case 'off':
            _onoff = 'off';

            document.getElementById("can").style.pointerEvents = 'none';
            document.getElementById("tempcan").style.pointerEvents = 'none';
            break;

        default:
            _onoff = 'on';

            document.getElementById("can").style.pointerEvents = 'unset';
            break;
    }
    if (eve == 'Pencil') {
        pencil_draw = true;
        rect_draw = false;
        circle_draw = false;
        arrow_draw = false;
        line_draw = false;
        eraser_draw = false;
        x_draw = false;
        undo_draw = false;
        text_draw = false;
        document.getElementById('Pencil').classList.add('active');
        document.getElementById('Rect').classList.remove('active');
        document.getElementById('Circle').classList.remove('active');
        document.getElementById('Arrow').classList.remove('active');
        document.getElementById('Text').classList.remove('active');
        document.getElementById('canvas-div').classList.add('d-none');
        //document.getElementById('Line').classList.remove('active');
        //document.getElementById('Eraser').classList.remove('active');
        //document.getElementById('xDraw').classList.remove('active');
        // document.getElementById('Undo').classList.remove('active');
    } else if (eve == 'Rect') {
        pencil_draw = false;
        rect_draw = true;
        circle_draw = false;
        arrow_draw = false;
        line_draw = false;
        eraser_draw = false;
        x_draw = false;
        undo_draw = false;
        text_draw = false;
        document.getElementById('Pencil').classList.remove('active');
        document.getElementById('Rect').classList.add('active');
        document.getElementById('Circle').classList.remove('active');
        document.getElementById('Arrow').classList.remove('active');
        document.getElementById('Text').classList.remove('active');
        document.getElementById('canvas-div').classList.add('d-none');
        //document.getElementById('Line').classList.remove('active');
        //document.getElementById('Eraser').classList.remove('active');
        //document.getElementById('xDraw').classList.remove('active');
        // document.getElementById('Undo').classList.remove('active');
    } else if (eve == 'Circle') {
        pencil_draw = false;
        rect_draw = false;
        circle_draw = true;
        arrow_draw = false;
        line_draw = false;
        eraser_draw = false;
        x_draw = false;
        undo_draw = false;
        text_draw = false;
        document.getElementById('Pencil').classList.remove('active');
        document.getElementById('Rect').classList.remove('active');
        document.getElementById('Circle').classList.add('active');
        document.getElementById('Arrow').classList.remove('active');
        document.getElementById('Text').classList.remove('active');
        document.getElementById('canvas-div').classList.add('d-none');
        //document.getElementById('Line').classList.remove('active');
        //document.getElementById('Eraser').classList.remove('active');
        //document.getElementById('xDraw').classList.remove('active');
        // document.getElementById('Undo').classList.remove('active');
    } else if (eve == 'Arrow') {
        pencil_draw = false;
        rect_draw = false;
        circle_draw = false;
        arrow_draw = true;
        line_draw = false;
        eraser_draw = false;
        x_draw = false;
        undo_draw = false;
        text_draw = false;
        document.getElementById('Pencil').classList.remove('active');
        document.getElementById('Rect').classList.remove('active');
        document.getElementById('Circle').classList.remove('active');
        document.getElementById('Arrow').classList.add('active');
        document.getElementById('Text').classList.remove('active');
        document.getElementById('canvas-div').classList.add('d-none');
        //document.getElementById('Line').classList.remove('active');
        //document.getElementById('Eraser').classList.remove('active');
        //document.getElementById('xDraw').classList.remove('active');
        // document.getElementById('Undo').classList.remove('active');
    } else if (eve == 'Line') {
        pencil_draw = false;
        rect_draw = false;
        circle_draw = false;
        arrow_draw = false;
        line_draw = true;
        eraser_draw = false;
        x_draw = false;
        undo_draw = false;
        text_draw = false;
        document.getElementById('Pencil').classList.remove('active');
        document.getElementById('Rect').classList.remove('active');
        document.getElementById('Circle').classList.remove('active');
        document.getElementById('Arrow').classList.remove('active');
        document.getElementById('Text').classList.remove('active');
        document.getElementById('canvas-div').classList.add('d-none');
        //document.getElementById('Line').classList.add('active');
        //document.getElementById('Eraser').classList.remove('active');
        //document.getElementById('xDraw').classList.remove('active');
        // document.getElementById('Undo').classList.remove('active');
    } else if (eve == 'Eraser') {
        pencil_draw = false;
        rect_draw = false;
        circle_draw = false;
        arrow_draw = false;
        line_draw = false;
        eraser_draw = true;
        x_draw = false;
        undo_draw = false;
        text_draw = false;
        document.getElementById('Pencil').classList.remove('active');
        document.getElementById('Rect').classList.remove('active');
        document.getElementById('Circle').classList.remove('active');
        document.getElementById('Arrow').classList.remove('active');
        document.getElementById('Text').classList.remove('active');
        document.getElementById('canvas-div').classList.add('d-none');
        //document.getElementById('Line').classList.remove('active');
        //document.getElementById('Eraser').classList.add('active');
        //document.getElementById('xDraw').classList.remove('active');
        // document.getElementById('Undo').classList.remove('active');
    } else if (eve == 'xDraw') {
        pencil_draw = false;
        rect_draw = false;
        circle_draw = false;
        arrow_draw = false;
        line_draw = false;
        eraser_draw = false;
        x_draw = true;
        undo_draw = false;
        text_draw = false;
        document.getElementById('Pencil').classList.remove('active');
        document.getElementById('Rect').classList.remove('active');
        document.getElementById('Circle').classList.remove('active');
        document.getElementById('Arrow').classList.remove('active');
        document.getElementById('Text').classList.remove('active');
        document.getElementById('canvas-div').classList.add('d-none');
        //document.getElementById('Line').classList.remove('active');
        //document.getElementById('Eraser').classList.remove('active');
        //document.getElementById('xDraw').classList.add('active');
        //document.getElementById('Undo').classList.remove('active');
    }
    else if (eve == 'Text') {
        pencil_draw = false;
        rect_draw = false;
        circle_draw = false;
        arrow_draw = false;
        line_draw = false;
        eraser_draw = false;
        x_draw = false;
        undo_draw = false;
        text_draw = true;
        document.getElementById('Pencil').classList.remove('active');
        document.getElementById('Rect').classList.remove('active');
        document.getElementById('Circle').classList.remove('active');
        document.getElementById('Arrow').classList.remove('active');
        document.getElementById('canvas-div').classList.remove('d-none');
        //document.getElementById('Line').classList.remove('active');
        //document.getElementById('Eraser').classList.remove('active');
        //document.getElementById('xDraw').classList.remove('active');
        //document.getElementById('Undo').classList.remove('active');
        document.getElementById('Text').classList.add('active');
    }
}

function initCanvas() {

    canvas = document.getElementById('can');
    overlay = document.getElementById('tempcan');
    ctx = canvas.getContext("2d");
    ctxo = overlay.getContext("2d");

    overlay.width = document.getElementById('cont-box').clientWidth;
    overlay.height = document.getElementById('cont-box').clientHeight - 50;
    canvas.width = document.getElementById('cont-box').clientWidth;
    canvas.height = document.getElementById('cont-box').clientHeight - 50;
    //overlay.width = 480;
    //overlay.height = 270;
    //canvas.width = 480;
    //canvas.height = 270;
    w = canvas.width;
    h = canvas.height;
    cPushArray = new Array();
    canvas.addEventListener("mousemove", function (e) {
        findxy('move', e, 'D')
    }, false);
    canvas.addEventListener("mousedown", function (e) {
        findxy('down', e, 'D')
    }, false);
    canvas.addEventListener("mouseup", function (e) {
        findxy('up', e, 'D')
    }, false);
    canvas.addEventListener("mouseout", function (e) {
        findxy('out', e, 'D')
    }, false);
    canvas.addEventListener("touchmove", function (e) {
        findxy('move', e, 'M')
    }, false);
    canvas.addEventListener("touchstart", function (e) {
        findxy('down', e, 'M')
    }, false);
    canvas.addEventListener("touchend", function (e) {
        findxy('up', e, 'M')
    }, false);
    canvas.addEventListener("touchcancel", function (e) {
        findxy('out', e, 'M')
    }, false);
    canvas.addEventListener('click', function (e) {

        if (x_draw) {


            startX = parseInt(e.pageX - canvas.offsetLeft);
            startY = parseInt(e.pageY - canvas.offsetTop);
            clickarr.push({ startX: startX, startY: startY });
            drawX(startX, startY);
            if (clickcnt > 0) {
                ctxo.beginPath();
                ctxo.moveTo(startX, startY);
                ctxo.lineTo(clickarr[clickcnt - 2].startX, clickarr[clickcnt - 2].startY);
                ctxo.stroke();
                ctxo.closePath();
                pushCanvas();
            }
        }
        else if (Text) {
            var text = document.getElementById('canvas-text').value;
            if (text.trim().length > 0) {

                startX = parseInt(e.pageX - canvas.offsetLeft);
                startY = parseInt(e.pageY - canvas.offsetTop);
                texts.push({
                    text: text,
                    x: startX,
                    y: startY,
                    color: x
                });
                ctx.font = "20px sans-serif";
                //ctxo.fillText(text, startX, startY);
                for (var i = 0; i < texts.length; i++) {
                    var text = texts[i];
                    text.width = ctx.measureText(text.text).width;
                    text.height = 16;
                }
                textDraw();
                document.getElementById('canvas-text').value = '';
            }

            //var input = document.getElementById("canvas-Text");
            //input.style.top = startX+"px";
            //input.style.left = startY + "px";
        }
    })
}
function textDraw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    for (var i = 0; i < texts.length; i++) {
        var text = texts[i];
        ctx.fillStyle = text.color;
        ctx.fillText(text.text, text.x, text.y);
    }
}
// test if x,y is inside the bounding box of texts[textIndex]
function textHittest(x, y, textIndex) {
    var text = texts[textIndex];
    return (x >= text.x && x <= text.x + text.width && y >= text.y - text.height && y <= text.y);
}
function draw() {
    ctx.beginPath();
    ctx.moveTo(prevX, prevY);
    ctx.lineTo(currX, currY);
    //ctx.strokeStyle = x;
    //ctx.lineWidth = y;
    ctx.stroke();
    ctx.closePath();
    ctxo.beginPath();
    ctxo.moveTo(prevX, prevY);
    ctxo.lineTo(currX, currY);
    //ctxo.strokeStyle = x;
    //ctxo.lineWidth = y;
    ctxo.stroke();
    ctxo.closePath();

}


function erase() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctxo.clearRect(0, 0, canvas.width, canvas.height);
    clickarr = new Array();
    cPushArray = new Array();
    texts = [];
    clickcnt = 0;
    //ctxo.beginPath();
    document.getElementById("canvasimg").style.display = "none";
}
function pushCanvas() {
    var dataURL = overlay.toDataURL();
    cPushArray.push(dataURL);
    undoStep = cPushArray.length;
}
function save() {
    document.getElementById("canvasimg").style.border = "2px solid";
    var dataURL = overlay.toDataURL();
    document.getElementById("canvasimg").src = dataURL;
    document.getElementById("canvasimg").style.display = "inline";
}

function findxy(res, e, device) {

    if (res == 'down') {
        if (device == 'D') {
            EventX = e.pageX;
            EventY = e.pageY;
        } else if (device == 'M') {
            if (e.touches.length === 2) {
                document.getElementById("can").style.pointerEvents = 'none';
                document.getElementById("tempcan").style.pointerEvents = 'none';
            }
            EventX = e.touches[0].pageX;
            EventY = e.touches[0].pageY;
        }
        e.preventDefault();
        e.stopPropagation();
        prevX = currX;
        prevY = currY;
        currX = EventX - canvas.offsetLeft;
        currY = EventY - canvas.offsetTop;

        flag = true;
        dot_flag = true;
        if (dot_flag) {
            if (pencil_draw) {
                ctx.beginPath();
                //ctx.fillStyle = x;
                ctx.fillRect(currX, currY, 2, 2);
                ctxo.fillRect(currX, currY, 2, 2);
                ctx.closePath();
                //pushCanvas()
                dot_flag = false;
            } else if (rect_draw) {

                // save the starting x/y of the rectangle
                //ctx.fillStyle = x;
                startX_rect = parseInt(EventX - canvas.offsetLeft);
                startY_rect = parseInt(EventY - canvas.offsetTop);

                // set a flag indicating the drag has begun
                dot_flag = false;
            } else if (circle_draw) {
                startX = parseInt(EventX - canvas.offsetLeft);
                startY = parseInt(EventY - canvas.offsetTop);
                //points.push({x:startX,y:startY})
                dot_flag = false;
            } else if (arrow_draw) {
                startX = parseInt(EventX - canvas.offsetLeft);
                startY = parseInt(EventY - canvas.offsetTop);
                dot_flag = false;
            } else if (line_draw) {
                startX = parseInt(EventX - canvas.offsetLeft);
                startY = parseInt(EventY - canvas.offsetTop);
                dot_flag = false;
            } else if (eraser_draw) {
                startX = parseInt(EventX - canvas.offsetLeft);
                startY = parseInt(EventY - canvas.offsetTop);
                dot_flag = false;
            } else if (x_draw) {
                startX = parseInt(EventX - canvas.offsetLeft);
                startY = parseInt(EventY - canvas.offsetTop);
                dot_flag = false;
            }
            else if (Text) {
                e.preventDefault();
                startX = parseInt(e.pageX - canvas.offsetLeft);
                startY = parseInt(e.pageY - canvas.offsetTop);

                // Put your mousedown stuff here
                for (var i = 0; i < texts.length; i++) {
                    if (textHittest(startX, startY, i)) {
                        selectedText = i;
                    }
                }
            }
        }
    }
    if (res == 'up' || res == "out") {
        if (device == 'D') {
            EventX = e.pageX;
            EventY = e.pageY;
        } else if (device == 'M') {
            if (e.touches.length === 2) {
                document.getElementById("can").style.pointerEvents = 'none';
                document.getElementById("tempcan").style.pointerEvents = 'none';
            }
            EventX = e.changedTouches[0].pageX;
            EventY = e.changedTouches[0].pageY;
        }
        flag = false;
        if (res == 'up' && pencil_draw) {
            //ctxo.strokeRect(prevStartX, prevStartY, prevWidth, prevHeight);
            pushCanvas()
        }
        else if (res == 'up' && rect_draw) {
            ctxo.strokeRect(prevStartX, prevStartY, prevWidth, prevHeight);
            pushCanvas()
        } else if (res == 'up' && circle_draw) {
            ctxo.beginPath();
            ctxo.moveTo(startX_circ, startY_circ + (y_circ - startY_circ) / 2);
            ctxo.bezierCurveTo(startX_circ, startY_circ, x_circ, startY_circ, x_circ, startY_circ + (y_circ - startY_circ) / 2);
            ctxo.bezierCurveTo(x_circ, y_circ, startX_circ, y_circ, startX_circ, startY_circ + (y_circ - startY_circ) / 2);
            ctxo.closePath();
            ctxo.stroke();
            //cPush();
            pushCanvas()
        } else if (res == 'up' && arrow_draw) {
            // var headlen = 10; // length of head in pixels
            // var dx = tox_Arrow - startX_Arrow;
            // var dy = toy_Arrow - startY_Arrow;
            // var angle = Math.atan2(dy, dx);
            // ctxo.beginPath();
            // ctxo.moveTo(startX_Arrow, startY_Arrow);
            // ctxo.lineTo(tox_Arrow, toy_Arrow);
            // ctxo.lineTo(tox_Arrow - headlen * Math.cos(angle - Math.PI / 6), toy_Arrow - headlen * Math.sin(angle - Math.PI / 6));
            // ctxo.moveTo(tox_Arrow, toy_Arrow);
            // ctxo.lineTo(tox_Arrow - headlen * Math.cos(angle + Math.PI / 6), toy_Arrow - headlen * Math.sin(angle + Math.PI / 6));
            // ctxo.stroke();
            drawArrow(ctxo, startX_Arrow, startY_Arrow, tox_Arrow, toy_Arrow, y, x, 'CTXO');
            pushCanvas()
        } else if (res == 'up' && line_draw) {
            ctxo.beginPath();
            ctxo.moveTo(startX, startY);
            ctxo.lineTo(mouseX, mouseY);
            ctxo.stroke();
            pushCanvas()
        } else if (res == 'up' && x_draw && device == 'M') {
            startX = parseInt(EventX - canvas.offsetLeft);
            startY = parseInt(EventY - canvas.offsetTop);
            clickarr.push({ startX: startX, startY: startY });
            drawX(startX, startY);
            if (clickcnt > 1) {
                ctxo.beginPath();
                ctxo.moveTo(startX, startY);
                ctxo.lineTo(clickarr[clickcnt - 2].startX, clickarr[clickcnt - 2].startY);
                ctxo.stroke();
                ctxo.closePath();
                pushCanvas();
            }
            // startX = parseInt(EventX - canvas.offsetLeft);
            // startY = parseInt(EventY - canvas.offsetTop);
            //ctxo.lineTo(mouseX, mouseY);
            //ctxo.stroke();
            //drawX(mouseX, mouseY);
        }
        else if (Text) {
            e.preventDefault();
            selectedText = -1;
        }

        if (texts.length > 0) {
            textDraw();
        }
    }
    if (res == 'move') {

        if (flag || x_draw) {
            if (device == 'D') {
                EventX = e.pageX;
                EventY = e.pageY;
            } else if (device == 'M') {
                if (e.touches.length === 2) {
                    document.getElementById("can").style.pointerEvents = 'none';
                    document.getElementById("tempcan").style.pointerEvents = 'none';
                }
                EventX = e.touches[0].pageX;
                EventY = e.touches[0].pageY;
            }
            e.preventDefault();
            e.stopPropagation();
            if (pencil_draw) {
                prevX = currX;
                prevY = currY;
                currX = EventX - canvas.offsetLeft;
                currY = EventY - canvas.offsetTop;
                draw();
            } else if (rect_draw) {


                // get the current mouse position
                mouseX = parseInt(EventX - canvas.offsetLeft);
                mouseY = parseInt(EventY - canvas.offsetTop);

                // calculate the rectangle width/height based
                // on starting vs current mouse position
                var width_rect = mouseX - startX_rect;
                var height_rect = mouseY - startY_rect;

                // clear the canvas
                ctx.clearRect(0, 0, canvas.width, canvas.height);

                // draw a new rect from the start position 
                // to the current mouse position
                ctx.strokeRect(startX_rect, startY_rect, width_rect, height_rect);

                prevStartX = startX_rect;
                prevStartY = startY_rect;

                prevWidth = width_rect;
                prevHeight = height_rect;
            } else if (circle_draw) {

                mouseX = parseInt(EventX - canvas.offsetLeft);
                mouseY = parseInt(EventY - canvas.offsetTop);
                drawOval(mouseX, mouseY);
            } else if (arrow_draw) {
                //var orgin = ctx.translate(currX, currY);
                mouseX = parseInt(EventX - canvas.offsetLeft);
                mouseY = parseInt(EventY - canvas.offsetTop);
                //drawLineArrowhead(ctx, startX, startY, mouseX, mouseY);
                drawArrow(ctx, startX, startY, mouseX, mouseY, y, x, 'CTX');
            } else if (line_draw) {
                //var orgin = ctx.translate(currX, currY);
                mouseX = parseInt(EventX - canvas.offsetLeft);
                mouseY = parseInt(EventY - canvas.offsetTop);
                drawLine();
                //drawLineArrowhead(ctx, startX, startY, mouseX, mouseY);
            } else if (eraser_draw) {
                mouseX = parseInt(EventX - canvas.offsetLeft);
                mouseY = parseInt(EventY - canvas.offsetTop);
                ctx.beginPath();
                ctxo.beginPath();
                ctx.globalCompositeOperation = "destination-out";
                ctxo.globalCompositeOperation = "destination-out";
                ctx.arc(mouseX, mouseY, 8, 0, Math.PI * 2, false);
                ctxo.arc(mouseX, mouseY, 8, 0, Math.PI * 2, false);
                ctx.fill();
                ctxo.fill();
                ctx.globalCompositeOperation = "source-over";
                ctxo.globalCompositeOperation = "source-over";

            } else if (x_draw) {
                //var orgin = ctx.translate(currX, currY);
                currX = parseInt(EventX - canvas.offsetLeft);
                currY = parseInt(EventY - canvas.offsetTop);
                //flag = false;
                //drawX(startX,startY)
            }
            else if (Text) {
                if (selectedText < 0) {
                    return;
                }
                e.preventDefault();
                mouseX = parseInt(e.pageX - canvas.offsetLeft);
                mouseY = parseInt(e.pageY - canvas.offsetTop);

                // Put your mousemove stuff here
                var dx = mouseX - startX;
                var dy = mouseY - startY;
                startX = mouseX;
                startY = mouseY;

                var text = texts[selectedText];
                text.x += dx;
                text.y += dy;
                textDraw();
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
            document.getElementById("can").style.pointerEvents = 'none';
            document.getElementById("tempcan").style.pointerEvents = 'none';
            //Panzoom.defaultOptions.cursor = 'arrow';
            //Panzoom(elem, { disableYAxis: true })
            break;

        default:
            _onoff = 'on';

            //Panzoom.defaultOptions.cursor = 'move'
            document.getElementById("can").style.pointerEvents = 'unset';

            break;
    }
}

function drawOval(x, y) {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.beginPath();
    ctx.moveTo(startX, startY + (y - startY) / 2);
    ctx.bezierCurveTo(startX, startY, x, startY, x, startY + (y - startY) / 2);
    ctx.bezierCurveTo(x, y, startX, y, startX, startY + (y - startY) / 2);
    ctx.closePath();
    ctx.stroke();
    startX_circ = startX;
    startY_circ = startY;
    x_circ = x;
    y_circ = y;
}

function drawLineArrowhead(context, fromx, fromy, tox, toy) {

    var dx = tox - fromx;
    var dy = toy - fromy;
    var headlen = 10; // length of head in pixels
    var angle = Math.atan2(dy, dx);
    context.clearRect(0, 0, canvas.width, canvas.height);
    context.beginPath();
    context.moveTo(fromx, fromy);
    context.lineTo(tox, toy);
    context.lineTo(tox - headlen * Math.cos(angle - Math.PI / 6), toy - headlen * Math.sin(angle - Math.PI / 6));
    context.moveTo(tox, toy);
    context.lineTo(tox - headlen * Math.cos(angle + Math.PI / 6), toy - headlen * Math.sin(angle + Math.PI / 6));
    context.stroke();
    startX_Arrow = fromx;
    startY_Arrow = fromy;
    tox_Arrow = tox;
    toy_Arrow = toy;
}

function drawLine() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.beginPath();
    ctx.moveTo(startX, startY);
    ctx.lineTo(mouseX, mouseY);
    ctx.stroke();

}

function drawX(x, y) {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.beginPath();
    ctxo.beginPath();
    ctx.moveTo(x - 7, y - 7);
    ctxo.moveTo(x - 7, y - 7);
    ctx.lineTo(x + 7, y + 7);
    ctxo.lineTo(x + 7, y + 7);
    ctx.stroke();
    ctxo.stroke();
    ctx.moveTo(x + 7, y - 7);
    ctxo.moveTo(x + 7, y - 7);
    ctx.lineTo(x - 7, y + 7);
    ctxo.lineTo(x - 7, y + 7);
    ctx.stroke();
    ctxo.stroke();
    clickcnt++;

}

function Undo() {
    if (undoStep > 0) {
        undoStep--;
        var undo = cPushArray[undoStep];
        ctx.clearRect(0, 0, w, h);
        ctxo.clearRect(0, 0, w, h);
        //console.log(undo);
        var img = new Image;
        img.src = undo;
        img.onload = function () {
            ctxo.drawImage(img, 0, 0); // Or at whatever offset you like
            //cPushArray.pop();
        };
    }
}
function Redo() {
    if (undoStep < cPushArray.length - 1) {
        undoStep++;
        var undo = cPushArray[undoStep];
        ctx.clearRect(0, 0, w, h);
        ctxo.clearRect(0, 0, w, h);
        var img = new Image;
        img.src = undo;
        img.onload = function () {
            ctxo.drawImage(img, 0, 0); // Or at whatever offset you like
        };
    }
}
function drawArrow(ctx, fromx, fromy, tox, toy, arrowWidth, color, context) {
    //variables to be used when creating the arrow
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
    startX_Arrow = fromx;
    startY_Arrow = fromy;
    tox_Arrow = tox;
    toy_Arrow = toy;
}

document.addEventListener('DOMContentLoaded', function () {
    //initCanvas();
});