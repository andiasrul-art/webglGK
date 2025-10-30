var gl,
    shaderProgram;

initGL();
createShaders();
createVertices(); 
draw();

function initGL() {
    var canvas = document.getElementById("canvas");
    console.log("Canvas element:", canvas);

    if (!canvas) {
        console.error("Kesalahan: Elemen Canvas tidak ditemukan!");
        return;
    }

    gl = canvas.getContext("webgl");
    
    if (!gl) {
        console.error("Kesalahan: WebGL tidak didukung di browser Anda.");
        return;
    }

    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.clearColor(1, 1, 1, 1);
}

function checkShaderError(shader, type) {
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
        console.error('KESALAHAN KOMPILASI ' + type + ' SHADER: ' + gl.getShaderInfoLog(shader));
        gl.deleteShader(shader);
        return false;
    }
    return true;
}

function checkProgramError(program) {
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
        console.error('KESALAHAN PENAUTAN PROGRAM: ' + gl.getProgramInfoLog(program));
        gl.deleteProgram(program);
        return false;
    }
    return true;
}

function createShaders() {
    var vs = "";
    vs += "attribute vec4 coords;";
    vs += "attribute float pointSize;";
    vs += "void main(void) {";
    vs += "  gl_Position = coords;"; 
    vs += "  gl_PointSize = pointSize;";
    vs += "}";

    var vertexShader = gl.createShader(gl.VERTEX_SHADER);
    gl.shaderSource(vertexShader, vs);
    gl.compileShader(vertexShader);
    if (!checkShaderError(vertexShader, 'VERTEX')) return;


    var fs = "";
    fs += "precision mediump float;";
    fs += "uniform vec4 color;";
    fs += "void main(void) {";
    fs += "  gl_FragColor = color;"; 
    fs += "}";

    var fragmentShader = gl.createShader(gl.FRAGMENT_SHADER);
    gl.shaderSource(fragmentShader, fs);
    gl.compileShader(fragmentShader);
    if (!checkShaderError(fragmentShader, 'FRAGMENT')) return;

    shaderProgram = gl.createProgram();
    gl.attachShader(shaderProgram, vertexShader);
    gl.attachShader(shaderProgram, fragmentShader);
    gl.linkProgram(shaderProgram);
    if (!checkProgramError(shaderProgram)) return;
    
    gl.useProgram(shaderProgram);
}

function createVertices() {
    var coords = gl.getAttribLocation(shaderProgram, "coords");
    gl.vertexAttrib3f(coords, 0.5, 0.5, 0); 

    var pointSize = gl.getAttribLocation(shaderProgram, "pointSize");
    gl.vertexAttrib1f(pointSize, 100); 

    var color = gl.getUniformLocation(shaderProgram, "color");
    gl.uniform4f(color, 1, 0, 1, 1);
}

function draw() {
    gl.clear(gl.COLOR_BUFFER_BIT); 

    gl.drawArrays(gl.POINTS, 0, 1); 
}