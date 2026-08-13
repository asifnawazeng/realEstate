name: Feature Request
description: Suggest a new feature
labels: ["enhancement"]
body:
  - type: textarea
    attributes:
      label: Is this feature related to a problem?
      description: Describe the problem this feature would solve
    validations:
      required: true
  - type: textarea
    attributes:
      label: Describe the solution you'd like
      description: Clear description of what you want to happen
    validations:
      required: true
  - type: textarea
    attributes:
      label: Describe alternatives you've considered
      description: Any alternative solutions or features you've considered
    validations:
      required: false
  - type: textarea
    attributes:
      label: Additional context
      description: Add any other context about the feature request
