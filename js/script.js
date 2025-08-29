// Calculator State Management
let currentMode = 'normal';
let display = document.getElementById('display');
let currentExpression = '';

// Sample calculation results for demo
const sampleResults = [
  'TI-84 Plus CE\nReady to calculate...',
  '2+3\n     5',
  'sin(45)\n     .7071067812',
  'Plot1 On\nY₁=X²',
  'WINDOW\nXmin=-10\nXmax=10',
  'Graph plotting...\n[Complex equation displayed]',
  '∫(x²,x,0,5)\n     41.666...',
  'Matrix[A]\n[[1,2][3,4]]',
  'STAT: LinReg\ny=2.1x+3.4\nr²=0.95'
];

let resultIndex = 0;

// Mode switching functionality
document.getElementById('normalMode').addEventListener('click', function () {
  setMode('normal');
});

document.getElementById('secondMode').addEventListener('click', function () {
  setMode('second');
});

document.getElementById('alphaMode').addEventListener('click', function () {
  setMode('alpha');
});

function setMode(mode) {
  // Remove active class from all mode buttons
  document.querySelectorAll('.mode-btn').forEach(btn => btn.classList.remove('active'));

  // Add active class to selected mode
  if (mode === 'normal') {
    document.getElementById('normalMode').classList.add('active');
  } else if (mode === 'second') {
    document.getElementById('secondMode').classList.add('active');
  } else if (mode === 'alpha') {
    document.getElementById('alphaMode').classList.add('active');
  }

  currentMode = mode;

  // Visual feedback for mode change
  display.innerHTML = `Mode: ${mode.toUpperCase()}\n` + display.innerHTML.split('\n').slice(1).join('\n');

  // Auto-reset to normal mode after 3 seconds for 2ND and ALPHA
  if (mode !== 'normal') {
    setTimeout(() => {
      if (currentMode === mode) { // Only reset if mode hasn't changed
        setMode('normal');
      }
    }, 3000);
  }
}

// Button click handling
document.querySelectorAll('.calc-btn').forEach(button => {
  button.addEventListener('click', function () {
    // Get the appropriate function based on current mode
    let action = '';
    if (currentMode === 'second' && this.dataset.second) {
      action = this.dataset.second;
    } else if (currentMode === 'alpha' && this.dataset.alpha) {
      action = this.dataset.alpha;
    } else {
      action = this.dataset.primary;
    }

    // Button press animation
    this.style.transform = 'scale(0.95)';
    setTimeout(() => {
      this.style.transform = '';
    }, 150);

    // Handle button action
    handleButtonPress(action, this);

    // Reset to normal mode after button press (except for mode buttons)
    if (currentMode !== 'normal' && !['2ND', 'ALPHA'].includes(action)) {
      setTimeout(() => setMode('normal'), 500);
    }
  });

  // Hover effect for desktop
  button.addEventListener('mouseenter', function () {
    // Show preview of what function would be executed
    const previewAction = currentMode === 'second' && this.dataset.second ? this.dataset.second :
      currentMode === 'alpha' && this.dataset.alpha ? this.dataset.alpha :
        this.dataset.primary;

    // Subtle visual feedback
    this.style.boxShadow = '0 8px 25px rgba(0,0,0,0.4)';
  });

  button.addEventListener('mouseleave', function () {
    this.style.boxShadow = '';
  });
});

function handleButtonPress(action, buttonElement) {
  if (!action) return;

  // Handle specific actions
  switch (action) {
    case 'CLEAR':
      display.innerHTML = 'TI-84 Plus CE<br>Ready to calculate...';
      currentExpression = '';
      break;

    case 'ENTER':
      // Cycle through sample results for demo
      display.innerHTML = sampleResults[resultIndex % sampleResults.length];
      resultIndex++;
      break;

    case 'DEL':
      if (currentExpression.length > 0) {
        currentExpression = currentExpression.slice(0, -1);
        updateDisplay();
      }
      break;

    case 'GRAPH':
      display.innerHTML = 'Plotting graph...<br>[Graph display area]<br>Press TRACE for details';
      break;

    case 'Y=':
      display.innerHTML = 'Function Editor<br>Y₁=<br>Y₂=<br>Y₃=';
      break;

    case 'WINDOW':
      display.innerHTML = 'WINDOW<br>Xmin=-10<br>Xmax=10<br>Ymin=-10<br>Ymax=10';
      break;

    case 'ZOOM':
      display.innerHTML = 'ZOOM MENU<br>1:ZBox<br>2:Zoom In<br>3:Zoom Out<br>4:ZDecimal';
      break;

    case 'TRACE':
      display.innerHTML = 'TRACE Mode<br>X=0 Y=0<br>Use ◄► to move cursor';
      break;

    case 'STAT':
      display.innerHTML = 'STAT MENU<br>1:Edit<br>2:SortA<br>3:SortD<br>4:ClrList';
      break;

    case 'MATH':
      display.innerHTML = 'MATH MENU<br>1:►Frac<br>2:►Dec<br>3:³√(<br>4:!';
      break;

    case 'APPS':
      display.innerHTML = 'APPLICATIONS<br>1:Finance<br>2:CelSheet<br>3:Conic<br>4:Inequality';
      break;

    case 'VARS':
      display.innerHTML = 'VARS MENU<br>1:Window<br>2:Zoom<br>3:GDB<br>4:Picture';
      break;

    case 'PRGM':
      display.innerHTML = 'PROGRAM MENU<br>1:Create New<br>2:Edit<br>3:Run<br>4:Delete';
      break;

    case 'MODE':
      display.innerHTML = 'MODE SETTINGS<br>Normal Sci Eng<br>Float 0123456789<br>Radian Degree<br>Func Par Pol Seq';
      break;

    case 'ON':
      display.innerHTML = 'TI-84 Plus CE<br>Initializing...<br>Ready to calculate...';
      break;

    default:
      // Handle numbers and operators
      if (/^[0-9+\-×÷().,^]$/.test(action) || ['SIN', 'COS', 'TAN', 'LOG', 'LN'].includes(action)) {
        currentExpression += action;
        updateDisplay();
      } else {
        // Show the function name for other buttons
        display.innerHTML = `${action}<br>${display.innerHTML.split('<br>').slice(1).join('<br>')}`;
      }
  }
}

function updateDisplay() {
  const lines = display.innerHTML.split('<br>');
  lines[lines.length - 1] = currentExpression || 'Ready to calculate...';
  display.innerHTML = lines.join('<br>');
}

// FAQ Toggle Function
function toggleFAQ(element) {
  const answer = element.nextElementSibling;
  const icon = element.querySelector('i');

  if (answer.classList.contains('show')) {
    answer.classList.remove('show');
    icon.classList.remove('fa-minus');
    icon.classList.add('fa-plus');
  } else {
    // Close all other FAQs
    document.querySelectorAll('.faq-answer').forEach(item => {
      item.classList.remove('show');
    });
    document.querySelectorAll('.faq-question i').forEach(item => {
      item.classList.remove('fa-minus');
      item.classList.add('fa-plus');
    });

    // Open clicked FAQ
    answer.classList.add('show');
    icon.classList.remove('fa-plus');
    icon.classList.add('fa-minus');
  }
}

// Initialize calculator
document.addEventListener('DOMContentLoaded', function () {
  // Add welcome message with typing effect
  setTimeout(() => {
    display.innerHTML = 'TI-84 Plus CE<br>Calculator Ready<br>Select function mode above';
  }, 1000);

  // Smooth scroll for internal links
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        target.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }
    });
  });
});

// Keyboard support for accessibility
document.addEventListener('keydown', function (e) {
  const keyMap = {
    '0': '0', '1': '1', '2': '2', '3': '3', '4': '4',
    '5': '5', '6': '6', '7': '7', '8': '8', '9': '9',
    '+': '+', '-': '−', '*': '×', '/': '÷',
    'Enter': 'ENTER', 'Backspace': 'DEL', 'Escape': 'CLEAR',
    '.': '.', '(': '(', ')': ')'
  };

  if (keyMap[e.key]) {
    e.preventDefault();
    const button = document.querySelector(`[data-primary="${keyMap[e.key]}"]`);
    if (button) {
      button.click();
    }
  }
});