function QAConsole() {
  return (
    <div className="qa-console">
      <div className="console-header">
        <div className="console-dots">
          <span></span>
          <span></span>
          <span></span>
        </div>

        <span className="console-title">
          CYPRESS TEST RUNNER
        </span>

        <span className="console-status">
          ● LIVE
        </span>
      </div>

      <div className="console-body">
        <div className="test-summary">
          <div>
            <span className="summary-label">TEST SUITE</span>
            <strong>Regression Suite</strong>
          </div>

          <div className="pass-rate">
            <strong>100%</strong>
            <span>PASS RATE</span>
          </div>
        </div>

        <div className="test-list">
          <div className="test-item">
            <span className="test-check">✓</span>
            <span>Authentication Tests</span>
            <span className="test-passed">PASSED</span>
          </div>

          <div className="test-item">
            <span className="test-check">✓</span>
            <span>Registration Tests</span>
            <span className="test-passed">PASSED</span>
          </div>

          <div className="test-item">
            <span className="test-check">✓</span>
            <span>API Integration Tests</span>
            <span className="test-passed">PASSED</span>
          </div>

          <div className="test-item">
            <span className="test-check">✓</span>
            <span>End-to-End Tests</span>
            <span className="test-passed">PASSED</span>
          </div>

          <div className="test-item">
            <span className="test-check">✓</span>
            <span>Regression Tests</span>
            <span className="test-passed">PASSED</span>
          </div>
        </div>

        <div className="console-divider"></div>

        <div className="console-metrics">
          <div>
            <strong>42</strong>
            <span>TESTS</span>
          </div>

          <div>
            <strong>42</strong>
            <span>PASSED</span>
          </div>

          <div>
            <strong>0</strong>
            <span>FAILED</span>
          </div>
        </div>

        <div className="code-preview">
          <div className="code-line">
            <span className="code-symbol">&gt;</span>
            cy.visit('/login')
          </div>

          <div className="code-line">
            <span className="code-symbol">&gt;</span>
            cy.get('[data-cy="email"]')
          </div>

          <div className="code-line">
            <span className="code-symbol">&gt;</span>
            cy.get('[data-cy="password"]')
          </div>

          <div className="code-line">
            <span className="code-symbol">&gt;</span>
            cy.contains('Login').click()
          </div>
        </div>
      </div>
    </div>
  );
}

export default QAConsole;