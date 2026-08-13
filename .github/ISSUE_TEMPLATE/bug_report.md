name: Bug Report
description: Report a bug or issue
labels: ["bug"]
body:
  - type: textarea
    attributes:
      label: Describe the bug
      description: A clear description of what the bug is
    validations:
      required: true
  - type: textarea
    attributes:
      label: Steps to reproduce
      description: Steps to reproduce the behavior
      placeholder: |
        1. Go to '...'
        2. Click on '...'
        3. See error '...'
    validations:
      required: true
  - type: textarea
    attributes:
      label: Expected behavior
      description: What did you expect to happen?
    validations:
      required: true
  - type: textarea
    attributes:
      label: Screenshots
      description: Add screenshots if applicable
  - type: textarea
    attributes:
      label: Environment
      description: |
        OS: (Windows, Mac, Linux)
        Browser: (Chrome, Firefox, Safari)
        Node version:
        npm version:
      placeholder: |
        OS: Windows 10
        Browser: Chrome
        Node: v16.0.0
        npm: 7.0.0
    validations:
      required: true
