"use strict";

const bcrypt = require("bcryptjs");

const ratingMasterData = [
    {

        "name": "Overall Change Assessment",
        "assessmentTypes": [
            {

                "name": "Impact",
                "description": "loren ipsum",

                "assessmentSubTypes": [
                    {

                        "name": "Employee",
                        "description": "loren ipsum 1",

                        "assessmentValues": [
                            {

                                "nature": "Significant",
                                "description": "Significant",
                                "signific": "H",
                                "rating": 10
                            },
                            {

                                "nature": "Moderate",
                                "description": "Moderate",
                                "signific": "M",
                                "rating": 7
                            },
                            {

                                "nature": "Minimal",
                                "description": "Minimal",
                                "signific": "L",
                                "rating": 3
                            },
                            {

                                "nature": "No Impact",
                                "description": "No Impact",
                                "signific": "L",
                                "rating": 3
                            }
                        ]
                    },
                    {

                        "name": "Customers",
                        "description": "loren ipsum 2",

                        "assessmentValues": [
                            {

                                "nature": "Significant",
                                "description": "Significant",
                                "signific": "H",
                                "rating": 10
                            },
                            {

                                "nature": "Moderate",
                                "description": "Moderate",
                                "signific": "M",
                                "rating": 7
                            },
                            {

                                "nature": "Minimal",
                                "description": "Minimal",
                                "signific": "L",
                                "rating": 3
                            },
                            {

                                "nature": "No Impact",
                                "description": "No Impact",
                                "signific": "L",
                                "rating": 3
                            }
                        ]
                    },
                    {

                        "name": "Job losses",
                        "description": "loren ipsum 3",

                        "assessmentValues": [
                            {

                                "nature": "Greater than 100 jobs",
                                "description": "Greater than 100 jobs",
                                "signific": "H",
                                "rating": 10
                            },
                            {

                                "nature": "50 - 100 jobs",
                                "description": "50 - 100 jobs",
                                "signific": "H",
                                "rating": 10
                            },
                            {

                                "nature": "21 - 50  jobs",
                                "description": "21 - 50  jobs",
                                "signific": "M",
                                "rating": 7
                            },
                            {

                                "nature": "11 - 20 jobs",
                                "description": "11 - 20 jobs",
                                "signific": "M",
                                "rating": 7
                            },
                            {

                                "nature": "1 - 10 jobs",
                                "description": "1 - 10 jobs",
                                "signific": "L",
                                "rating": 3
                            },
                            {

                                "nature": "No Impact",
                                "description": "No Impact",
                                "signific": "L",
                                "rating": 3
                            }
                        ]
                    },
                    {

                        "name": "Behaviour/Culture",
                        "description": "loren ipsum 4",

                        "assessmentValues": [
                            {

                                "nature": "Significant",
                                "description": "Significant",
                                "signific": "H",
                                "rating": 10
                            },
                            {

                                "nature": "Moderate",
                                "description": "Moderate",
                                "signific": "M",
                                "rating": 7
                            },
                            {

                                "nature": "Minimal",
                                "description": "Minimal",
                                "signific": "L",
                                "rating": 3
                            },
                            {

                                "nature": "No Impact",
                                "description": "No Impact",
                                "signific": "L",
                                "rating": 3
                            }
                        ]
                    },
                    {

                        "name": "Suppliers",
                        "description": "loren ipsum 5",

                        "assessmentValues": [
                            {

                                "nature": "Significant",
                                "description": "Significant",
                                "signific": "H",
                                "rating": 10
                            },
                            {

                                "nature": "Moderate",
                                "description": "Moderate",
                                "signific": "M",
                                "rating": 7
                            },
                            {

                                "nature": "Minimal",
                                "description": "Minimal",
                                "signific": "L",
                                "rating": 3
                            },
                            {

                                "nature": "No Impact",
                                "description": "No Impact",
                                "signific": "L",
                                "rating": 3
                            }
                        ]
                    },
                    {

                        "name": "New Roles",
                        "description": "loren ipsum 6",

                        "assessmentValues": [
                            {

                                "nature": "New roles created",
                                "description": "New roles created",
                                "signific": "H",
                                "rating": 10
                            },
                            {

                                "nature": "New roles and teams created",
                                "description": "New roles and teams created",
                                "signific": "M",
                                "rating": 7
                            },
                            {

                                "nature": "No new roles created",
                                "description": "No new roles created",
                                "signific": "L",
                                "rating": 3
                            }
                        ]
                    }
                ]
            },
            {

                "name": "Scope",
                "description": "lorem ipsum",

                "assessmentSubTypes": [
                    {

                        "name": "Employees in scope",
                        "description": "loren ipsum 7",

                        "assessmentValues": [
                            {

                                "nature": "greater than 150 staff",
                                "description": "greater than 150 staff",
                                "signific": "H",
                                "rating": 10
                            },
                            {

                                "nature": "51 - 150 staff",
                                "description": "51 - 150 staff",
                                "signific": "M",
                                "rating": 7
                            },
                            {

                                "nature": "16 - 50 staff",
                                "description": "16 - 50 staff",
                                "signific": "L",
                                "rating": 3
                            },
                            {

                                "nature": "1-15 staff",
                                "description": "1-15 staff",
                                "signific": "L",
                                "rating": 3
                            }
                        ]
                    },
                    {

                        "name": "Customers in scope",
                        "description": "loren ipsum 8",

                        "assessmentValues": [
                            {

                                "nature": "Greater than 10000 customers",
                                "description": "Greater than 10000 customers",
                                "signific": "H",
                                "rating": 10
                            },
                            {

                                "nature": "1001 - 10000 customers",
                                "description": "1001 - 10000 customers",
                                "signific": "M",
                                "rating": 7
                            },
                            {

                                "nature": "less than 1000 customers",
                                "description": "less than 1000 customers",
                                "signific": "L",
                                "rating": 3
                            },
                            {

                                "nature": "no customers in scope",
                                "description": "no customers in scope",
                                "signific": "L",
                                "rating": 3
                            }
                        ]
                    },
                    {

                        "name": "Areas in scope",
                        "description": "loren ipsum 9",

                        "assessmentValues": [
                            {

                                "nature": "Greater than 5 businesses in multiple geographies ",
                                "description": "Greater than 5 businesses in multiple geographies ",
                                "signific": "H",
                                "rating": 10
                            },
                            {

                                "nature": "Greater than 5 businesses in one geography",
                                "description": "Greater than 5 businesses in one geography",
                                "signific": "H",
                                "rating": 10
                            },
                            {

                                "nature": "3 - 5 businesses in multiple geographies",
                                "description": "3 - 5 businesses in multiple geographies",
                                "signific": "M",
                                "rating": 7
                            },
                            {

                                "nature": "3 - 5 businesses in one geography",
                                "description": "3 - 5 businesses in one geography",
                                "signific": "M",
                                "rating": 7
                            },
                            {

                                "nature": "1- 3 businesses in one geography",
                                "description": "1- 3 businesses in one geography",
                                "signific": "L",
                                "rating": 3
                            },
                            {

                                "nature": "1 - 3 businesses in multiple geographies",
                                "description": "1 - 3 businesses in multiple geographies",
                                "signific": "L",
                                "rating": 3
                            }
                        ]
                    }
                ]
            },
            {

                "name": "Challenge",
                "description": "loren ipsum 3",

                "assessmentSubTypes": [
                    {

                        "name": "Complexity",
                        "description": "loren ipsum 10",

                        "assessmentValues": [
                            {

                                "nature": "Highly complicated ",
                                "description": "Highly complicated ",
                                "signific": "H",
                                "rating": 10
                            },
                            {

                                "nature": "Moderately complicated",
                                "description": "Moderately complicated",
                                "signific": "M",
                                "rating": 7
                            },
                            {

                                "nature": "Minimally complicated",
                                "description": "Minimally complicated",
                                "signific": "L",
                                "rating": 3
                            }
                        ]
                    },
                    {

                        "name": "Timeframe",
                        "description": "loren ipsum 11",

                        "assessmentValues": [
                            {

                                "nature": "Extremely demanding timeframe",
                                "description": "Extremely demanding timeframe",
                                "signific": "H",
                                "rating": 10
                            },
                            {

                                "nature": "Challenging timeframe, yet achievable",
                                "description": "Challenging timeframe, yet achievable",
                                "signific": "M",
                                "rating": 7
                            },
                            {

                                "nature": "Reasonable timeframe",
                                "description": "Reasonable timeframe",
                                "signific": "L",
                                "rating": 3
                            },
                            {

                                "nature": "No timeframe established as yet",
                                "description": "No timeframe established as yet",
                                "signific": "H",
                                "rating": 10
                            }
                        ]
                    },
                    {

                        "name": "Resistance (Employee)",
                        "description": "loren ipsum 12",

                        "assessmentValues": [
                            {

                                "nature": "High level of resistance",
                                "description": "High level of resistance",
                                "signific": "H",
                                "rating": 10
                            },
                            {

                                "nature": "Medium level of resistance",
                                "description": "Medium level of resistance",
                                "signific": "M",
                                "rating": 7
                            },
                            {

                                "nature": "Minimal or no resistance",
                                "description": "Minimal or no resistance",
                                "signific": "L",
                                "rating": 3
                            },
                            {

                                "nature": "No idea",
                                "description": "No idea",
                                "signific": "H",
                                "rating": 10
                            }
                        ]
                    },
                    {

                        "name": "IR/Legal/Compliance",
                        "description": "loren ipsum 13",

                        "assessmentValues": [
                            {

                                "nature": "Significant number of issues ",
                                "description": "Significant number of issues ",
                                "signific": "L",
                                "rating": 4
                            },
                            {

                                "nature": "Considerable number of issues",
                                "description": "Considerable number of issues",
                                "signific": "L",
                                "rating": 4
                            },
                            {

                                "nature": "Minimal issues",
                                "description": "Minimal issues",
                                "signific": "L",
                                "rating": 4
                            },
                            {

                                "nature": "Not applicable/no issues",
                                "description": "Not applicable/no issues",
                                "signific": "L",
                                "rating": 4
                            }
                        ]
                    },
                    {

                        "name": "Resistance (Line Managers)",
                        "description": "loren ipsum 14",

                        "assessmentValues": [
                            {

                                "nature": "High level of resistance",
                                "description": "High level of resistance",
                                "signific": "H",
                                "rating": 10
                            },
                            {

                                "nature": "Medium level of resistance",
                                "description": "Medium level of resistance",
                                "signific": "M",
                                "rating": 7
                            },
                            {

                                "nature": "Minimal or no resistance",
                                "description": "Minimal or no resistance",
                                "signific": "L",
                                "rating": 3
                            },
                            {

                                "nature": "No idea",
                                "description": "No idea",
                                "signific": "H",
                                "rating": 10
                            }
                        ]
                    },
                    {

                        "name": "Resistance (Customers)",
                        "description": "loren ipsum 15",

                        "assessmentValues": [
                            {

                                "nature": "High level of resistance",
                                "description": "High level of resistance",
                                "signific": "H",
                                "rating": 10
                            },
                            {

                                "nature": "Medium level of resistance",
                                "description": "Medium level of resistance",
                                "signific": "M",
                                "rating": 7
                            },
                            {

                                "nature": "Minimal or no resistance",
                                "description": "Minimal or no resistance",
                                "signific": "L",
                                "rating": 3
                            },
                            {

                                "nature": "Not applicable",
                                "description": "Not applicable",
                                "signific": "L",
                                "rating": 3
                            }
                        ]
                    }
                ]
            }
        ]
    },
    {

        "name": "Change Components",
        "assessmentTypes": [
            {

                "name": "Stakeholder Management",
                "description": "loren ipsum 4",

                "assessmentSubTypes": [
                    {

                        "name": "Rating - Scale/Effort",
                        "description": "loren ipsum 21",

                        "assessmentValues": [
                            {

                                "nature": "Significant",
                                "description": "Significant",
                                "signific": "H",
                                "rating": 10
                            },
                            {

                                "nature": "Moderate",
                                "description": "Moderate",
                                "signific": "M",
                                "rating": 7
                            },
                            {

                                "nature": "Minimal",
                                "description": "Minimal",
                                "signific": "L",
                                "rating": 3
                            },
                            {

                                "nature": "No Impact",
                                "description": "No Impact",
                                "signific": "L",
                                "rating": 3
                            }
                        ]
                    },
                    {

                        "name": "Rating - Challenge",
                        "description": "loren ipsum 22",

                        "assessmentValues": [
                            {

                                "nature": "Significant",
                                "description": "Significant",
                                "signific": "H",
                                "rating": 10
                            },
                            {

                                "nature": "Moderate",
                                "description": "Moderate",
                                "signific": "M",
                                "rating": 7
                            },
                            {

                                "nature": "Minimal",
                                "description": "Minimal",
                                "signific": "L",
                                "rating": 3
                            },
                            {

                                "nature": "No Impact",
                                "description": "No Impact",
                                "signific": "L",
                                "rating": 3
                            }
                        ]
                    }
                ]
            },
            {

                "name": "Change Leadership",
                "description": "loren ipsum 5",

                "assessmentSubTypes": [
                    {

                        "name": "Rating - Scale/Effort",
                        "description": "loren ipsum 23",

                        "assessmentValues": [
                            {

                                "nature": "Significant",
                                "description": "Significant",
                                "signific": "H",
                                "rating": 10
                            },
                            {

                                "nature": "Moderate",
                                "description": "Moderate",
                                "signific": "M",
                                "rating": 7
                            },
                            {

                                "nature": "Minimal",
                                "description": "Minimal",
                                "signific": "L",
                                "rating": 3
                            },
                            {

                                "nature": "No Impact",
                                "description": "No Impact",
                                "signific": "L",
                                "rating": 3
                            }
                        ]
                    },
                    {

                        "name": "Rating - Challenge",
                        "description": "loren ipsum 24",

                        "assessmentValues": [
                            {

                                "nature": "Significant",
                                "description": "Significant",
                                "signific": "H",
                                "rating": 10
                            },
                            {

                                "nature": "Moderate",
                                "description": "Moderate",
                                "signific": "M",
                                "rating": 7
                            },
                            {

                                "nature": "Minimal",
                                "description": "Minimal",
                                "signific": "L",
                                "rating": 3
                            },
                            {

                                "nature": "No Impact",
                                "description": "No Impact",
                                "signific": "L",
                                "rating": 3
                            }
                        ]
                    }
                ]
            },
            {

                "name": "Communications and Engagement ",
                "description": "loren ipsum 6",

                "assessmentSubTypes": [
                    {

                        "name": "Rating - Scale/Effort",
                        "description": "loren ipsum 25",

                        "assessmentValues": [
                            {

                                "nature": "Significant",
                                "description": "Significant",
                                "signific": "H",
                                "rating": 10
                            },
                            {

                                "nature": "Moderate",
                                "description": "Moderate",
                                "signific": "M",
                                "rating": 7
                            },
                            {

                                "nature": "Minimal",
                                "description": "Minimal",
                                "signific": "L",
                                "rating": 3
                            },
                            {

                                "nature": "No Impact",
                                "description": "No Impact",
                                "signific": "L",
                                "rating": 3
                            }
                        ]
                    },
                    {

                        "name": "Rating - Challenge",
                        "description": "loren ipsum 26",

                        "assessmentValues": [
                            {

                                "nature": "Significant",
                                "description": "Significant",
                                "signific": "H",
                                "rating": 10
                            },
                            {

                                "nature": "Moderate",
                                "description": "Moderate",
                                "signific": "M",
                                "rating": 7
                            },
                            {

                                "nature": "Minimal",
                                "description": "Minimal",
                                "signific": "L",
                                "rating": 3
                            },
                            {

                                "nature": "No Impact",
                                "description": "No Impact",
                                "signific": "L",
                                "rating": 3
                            }
                        ]
                    }
                ]
            },
            {

                "name": "Process and Systems Re-design",
                "description": "loren ipsum 7",

                "assessmentSubTypes": [
                    {

                        "name": "Rating - Scale/Effort",
                        "description": "loren ipsum 27",

                        "assessmentValues": [
                            {

                                "nature": "Significant",
                                "description": "Significant",
                                "signific": "H",
                                "rating": 10
                            },
                            {

                                "nature": "Moderate",
                                "description": "Moderate",
                                "signific": "M",
                                "rating": 7
                            },
                            {

                                "nature": "Minimal",
                                "description": "Minimal",
                                "signific": "L",
                                "rating": 3
                            },
                            {

                                "nature": "No Impact",
                                "description": "No Impact",
                                "signific": "L",
                                "rating": 3
                            }
                        ]
                    },
                    {

                        "name": "Rating - Challenge",
                        "description": "loren ipsum 28",

                        "assessmentValues": [
                            {

                                "nature": "Significant",
                                "description": "Significant",
                                "signific": "H",
                                "rating": 10
                            },
                            {

                                "nature": "Moderate",
                                "description": "Moderate",
                                "signific": "M",
                                "rating": 7
                            },
                            {

                                "nature": "Minimal",
                                "description": "Minimal",
                                "signific": "L",
                                "rating": 3
                            },
                            {

                                "nature": "No Impact",
                                "description": "No Impact",
                                "signific": "L",
                                "rating": 3
                            }
                        ]
                    }
                ]
            },
            {

                "name": "Business Strategy and Operating Model",
                "description": "loren ipsum 8",

                "assessmentSubTypes": [
                    {

                        "name": "Rating - Scale/Effort",
                        "description": "loren ipsum 29",

                        "assessmentValues": [
                            {

                                "nature": "Significant",
                                "description": "Significant",
                                "signific": "H",
                                "rating": 10
                            },
                            {

                                "nature": "Moderate",
                                "description": "Moderate",
                                "signific": "M",
                                "rating": 7
                            },
                            {

                                "nature": "Minimal",
                                "description": "Minimal",
                                "signific": "L",
                                "rating": 3
                            },
                            {

                                "nature": "No Impact",
                                "description": "No Impact",
                                "signific": "L",
                                "rating": 3
                            }
                        ]
                    },
                    {

                        "name": "Rating - Challenge",
                        "description": "loren ipsum 30",

                        "assessmentValues": [
                            {

                                "nature": "Significant",
                                "description": "Significant",
                                "signific": "H",
                                "rating": 10
                            },
                            {

                                "nature": "Moderate",
                                "description": "Moderate",
                                "signific": "M",
                                "rating": 7
                            },
                            {

                                "nature": "Minimal",
                                "description": "Minimal",
                                "signific": "L",
                                "rating": 3
                            },
                            {

                                "nature": "No Impact",
                                "description": "No Impact",
                                "signific": "L",
                                "rating": 3
                            }
                        ]
                    }
                ]
            },
            {

                "name": "Job Re-design",
                "description": "loren ipsum 9",

                "assessmentSubTypes": [
                    {

                        "name": "Rating - Scale/Effort",
                        "description": "loren ipsum 31",

                        "assessmentValues": [
                            {

                                "nature": "Significant",
                                "description": "Significant",
                                "signific": "H",
                                "rating": 10
                            },
                            {

                                "nature": "Moderate",
                                "description": "Moderate",
                                "signific": "M",
                                "rating": 7
                            },
                            {

                                "nature": "Minimal",
                                "description": "Minimal",
                                "signific": "L",
                                "rating": 3
                            },
                            {

                                "nature": "No Impact",
                                "description": "No Impact",
                                "signific": "L",
                                "rating": 3
                            }
                        ]
                    },
                    {

                        "name": "Rating - Challenge",
                        "description": "loren ipsum 32",

                        "assessmentValues": [
                            {

                                "nature": "Significant",
                                "description": "Significant",
                                "signific": "H",
                                "rating": 10
                            },
                            {

                                "nature": "Moderate",
                                "description": "Moderate",
                                "signific": "M",
                                "rating": 7
                            },
                            {

                                "nature": "Minimal",
                                "description": "Minimal",
                                "signific": "L",
                                "rating": 3
                            },
                            {

                                "nature": "No Impact",
                                "description": "No Impact",
                                "signific": "L",
                                "rating": 3
                            }
                        ]
                    }
                ]
            },
            {

                "name": "Capability: Skills Definition and Development ",
                "description": "loren ipsum 10",

                "assessmentSubTypes": [
                    {

                        "name": "Rating - Scale/Effort",
                        "description": "loren ipsum 33",

                        "assessmentValues": [
                            {

                                "nature": "Significant",
                                "description": "Significant",
                                "signific": "H",
                                "rating": 10
                            },
                            {

                                "nature": "Moderate",
                                "description": "Moderate",
                                "signific": "M",
                                "rating": 7
                            },
                            {

                                "nature": "Minimal",
                                "description": "Minimal",
                                "signific": "L",
                                "rating": 3
                            },
                            {

                                "nature": "No Impact",
                                "description": "No Impact",
                                "signific": "L",
                                "rating": 3
                            }
                        ]
                    },
                    {

                        "name": "Rating - Challenge",
                        "description": "loren ipsum 34",

                        "assessmentValues": [
                            {

                                "nature": "Significant",
                                "description": "Significant",
                                "signific": "H",
                                "rating": 10
                            },
                            {

                                "nature": "Moderate",
                                "description": "Moderate",
                                "signific": "M",
                                "rating": 7
                            },
                            {

                                "nature": "Minimal",
                                "description": "Minimal",
                                "signific": "L",
                                "rating": 3
                            },
                            {

                                "nature": "No Impact",
                                "description": "No Impact",
                                "signific": "L",
                                "rating": 3
                            }
                        ]
                    }
                ]
            },
            {

                "name": "Restructuring",
                "description": "loren ipsum 11",

                "assessmentSubTypes": [
                    {

                        "name": "Rating - Scale/Effort",
                        "description": "loren ipsum 35",

                        "assessmentValues": [
                            {

                                "nature": "Significant",
                                "description": "Significant",
                                "signific": "H",
                                "rating": 10
                            },
                            {

                                "nature": "Moderate",
                                "description": "Moderate",
                                "signific": "M",
                                "rating": 7
                            },
                            {

                                "nature": "Minimal",
                                "description": "Minimal",
                                "signific": "L",
                                "rating": 3
                            },
                            {

                                "nature": "No Impact",
                                "description": "No Impact",
                                "signific": "L",
                                "rating": 3
                            }
                        ]
                    },
                    {

                        "name": "Rating - Challenge",
                        "description": "loren ipsum 36",

                        "assessmentValues": [
                            {

                                "nature": "Significant",
                                "description": "Significant",
                                "signific": "H",
                                "rating": 10
                            },
                            {

                                "nature": "Moderate",
                                "description": "Moderate",
                                "signific": "M",
                                "rating": 7
                            },
                            {

                                "nature": "Minimal",
                                "description": "Minimal",
                                "signific": "L",
                                "rating": 3
                            },
                            {

                                "nature": "No Impact",
                                "description": "No Impact",
                                "signific": "L",
                                "rating": 3
                            }
                        ]
                    }
                ]
            },
            {

                "name": "Behaviour / Culture Change ",
                "description": "loren ipsum 12",

                "assessmentSubTypes": [
                    {

                        "name": "Rating - Scale/Effort",
                        "description": "loren ipsum 37",

                        "assessmentValues": [
                            {

                                "nature": "Significant",
                                "description": "Significant",
                                "signific": "H",
                                "rating": 10
                            },
                            {

                                "nature": "Moderate",
                                "description": "Moderate",
                                "signific": "M",
                                "rating": 7
                            },
                            {

                                "nature": "Minimal",
                                "description": "Minimal",
                                "signific": "L",
                                "rating": 3
                            },
                            {

                                "nature": "No Impact",
                                "description": "No Impact",
                                "signific": "L",
                                "rating": 3
                            }
                        ]
                    },
                    {

                        "name": "Rating - Challenge",
                        "description": "loren ipsum 38",

                        "assessmentValues": [
                            {

                                "nature": "Significant",
                                "description": "Significant",
                                "signific": "H",
                                "rating": 10
                            },
                            {

                                "nature": "Moderate",
                                "description": "Moderate",
                                "signific": "M",
                                "rating": 7
                            },
                            {

                                "nature": "Minimal",
                                "description": "Minimal",
                                "signific": "L",
                                "rating": 3
                            },
                            {

                                "nature": "No Impact",
                                "description": "No Impact",
                                "signific": "L",
                                "rating": 3
                            }
                        ]
                    }
                ]
            },
            {

                "name": "Performance Management",
                "description": "loren ipsum 13",

                "assessmentSubTypes": [
                    {

                        "name": "Rating - Scale/Effort",
                        "description": "loren ipsum 39",

                        "assessmentValues": [
                            {

                                "nature": "Significant",
                                "description": "Significant",
                                "signific": "H",
                                "rating": 10
                            },
                            {

                                "nature": "Moderate",
                                "description": "Moderate",
                                "signific": "M",
                                "rating": 7
                            },
                            {

                                "nature": "Minimal",
                                "description": "Minimal",
                                "signific": "L",
                                "rating": 3
                            },
                            {

                                "nature": "No Impact",
                                "description": "No Impact",
                                "signific": "L",
                                "rating": 3
                            }
                        ]
                    },
                    {

                        "name": "Rating - Challenge",
                        "description": "loren ipsum 40",

                        "assessmentValues": [
                            {

                                "nature": "Significant",
                                "description": "Significant",
                                "signific": "H",
                                "rating": 10
                            },
                            {

                                "nature": "Moderate",
                                "description": "Moderate",
                                "signific": "M",
                                "rating": 7
                            },
                            {

                                "nature": "Minimal",
                                "description": "Minimal",
                                "signific": "L",
                                "rating": 3
                            },
                            {

                                "nature": "No Impact",
                                "description": "No Impact",
                                "signific": "L",
                                "rating": 3
                            }
                        ]
                    }
                ]
            },
            {

                "name": "Resourcing, Costing and Scheduling ",
                "description": "loren ipsum 14",

                "assessmentSubTypes": [
                    {

                        "name": "Rating - Scale/Effort",
                        "description": "loren ipsum 41",

                        "assessmentValues": [
                            {

                                "nature": "Significant",
                                "description": "Significant",
                                "signific": "H",
                                "rating": 10
                            },
                            {

                                "nature": "Moderate",
                                "description": "Moderate",
                                "signific": "M",
                                "rating": 7
                            },
                            {

                                "nature": "Minimal",
                                "description": "Minimal",
                                "signific": "L",
                                "rating": 3
                            },
                            {

                                "nature": "No Impact",
                                "description": "No Impact",
                                "signific": "L",
                                "rating": 3
                            }
                        ]
                    },
                    {

                        "name": "Rating - Challenge",
                        "description": "loren ipsum 42",

                        "assessmentValues": [
                            {

                                "nature": "Significant",
                                "description": "Significant",
                                "signific": "H",
                                "rating": 10
                            },
                            {

                                "nature": "Moderate",
                                "description": "Moderate",
                                "signific": "M",
                                "rating": 7
                            },
                            {

                                "nature": "Minimal",
                                "description": "Minimal",
                                "signific": "L",
                                "rating": 3
                            },
                            {

                                "nature": "No Impact",
                                "description": "No Impact",
                                "signific": "L",
                                "rating": 3
                            }
                        ]
                    }
                ]
            },
            {

                "name": "Risk Management (Change Management Risks)",
                "description": "loren ipsum 15",

                "assessmentSubTypes": [
                    {

                        "name": "Rating - Scale/Effort",
                        "description": "loren ipsum 43",

                        "assessmentValues": [
                            {

                                "nature": "Significant",
                                "description": "Significant",
                                "signific": "H",
                                "rating": 10
                            },
                            {

                                "nature": "Moderate",
                                "description": "Moderate",
                                "signific": "M",
                                "rating": 7
                            },
                            {

                                "nature": "Minimal",
                                "description": "Minimal",
                                "signific": "L",
                                "rating": 3
                            },
                            {

                                "nature": "No Impact",
                                "description": "No Impact",
                                "signific": "L",
                                "rating": 3
                            }
                        ]
                    },
                    {

                        "name": "Rating - Challenge",
                        "description": "loren ipsum 44",

                        "assessmentValues": [
                            {

                                "nature": "Significant",
                                "description": "Significant",
                                "signific": "H",
                                "rating": 10
                            },
                            {

                                "nature": "Moderate",
                                "description": "Moderate",
                                "signific": "M",
                                "rating": 7
                            },
                            {

                                "nature": "Minimal",
                                "description": "Minimal",
                                "signific": "L",
                                "rating": 3
                            },
                            {

                                "nature": "No Impact",
                                "description": "No Impact",
                                "signific": "L",
                                "rating": 3
                            }
                        ]
                    }
                ]
            },
            {

                "name": "Business rules / Policy / Procedures",
                "description": "loren ipsum 17",

                "assessmentSubTypes": [
                    {

                        "name": "Rating - Scale/Effort",
                        "description": "loren ipsum 45",

                        "assessmentValues": [
                            {

                                "nature": "Significant",
                                "description": "Significant",
                                "signific": "H",
                                "rating": 10
                            },
                            {

                                "nature": "Moderate",
                                "description": "Moderate",
                                "signific": "M",
                                "rating": 7
                            },
                            {

                                "nature": "Minimal",
                                "description": "Minimal",
                                "signific": "L",
                                "rating": 3
                            },
                            {

                                "nature": "No Impact",
                                "description": "No Impact",
                                "signific": "L",
                                "rating": 3
                            }
                        ]
                    },
                    {

                        "name": "Rating - Challenge",
                        "description": "loren ipsum 46",

                        "assessmentValues": [
                            {

                                "nature": "Significant",
                                "description": "Significant",
                                "signific": "H",
                                "rating": 10
                            },
                            {

                                "nature": "Moderate",
                                "description": "Moderate",
                                "signific": "M",
                                "rating": 7
                            },
                            {

                                "nature": "Minimal",
                                "description": "Minimal",
                                "signific": "L",
                                "rating": 3
                            },
                            {

                                "nature": "No Impact",
                                "description": "No Impact",
                                "signific": "L",
                                "rating": 3
                            }
                        ]
                    }
                ]
            },
            {

                "name": "Industrial Relations / Legal / Compliance",
                "description": "loren ipsum 16",

                "assessmentSubTypes": [
                    {

                        "name": "Rating - Scale/Effort",
                        "description": "loren ipsum 47",

                        "assessmentValues": [
                            {

                                "nature": "Significant",
                                "description": "Significant",
                                "signific": "H",
                                "rating": 10
                            },
                            {

                                "nature": "Moderate",
                                "description": "Moderate",
                                "signific": "M",
                                "rating": 7
                            },
                            {

                                "nature": "Minimal",
                                "description": "Minimal",
                                "signific": "L",
                                "rating": 3
                            },
                            {

                                "nature": "No Impact",
                                "description": "No Impact",
                                "signific": "L",
                                "rating": 3
                            }
                        ]
                    },
                    {

                        "name": "Rating - Challenge",
                        "description": "loren ipsum 48",

                        "assessmentValues": [
                            {

                                "nature": "Significant",
                                "description": "Significant",
                                "signific": "H",
                                "rating": 10
                            },
                            {

                                "nature": "Moderate",
                                "description": "Moderate",
                                "signific": "M",
                                "rating": 7
                            },
                            {

                                "nature": "Minimal",
                                "description": "Minimal",
                                "signific": "L",
                                "rating": 3
                            },
                            {

                                "nature": "No Impact",
                                "description": "No Impact",
                                "signific": "L",
                                "rating": 3
                            }
                        ]
                    }
                ]
            }
        ]
    },
    {

        "name": "Change Environment",
        "assessmentTypes": [
            {

                "name": "Change Environment",
                "description": "lorem ipsum 18",

                "assessmentSubTypes": [
                    {

                        "name": "Rating",
                        "description": "loren ipsum 16",

                        "assessmentValues": [
                            {

                                "nature": "High level of resistance",
                                "description": "High level of resistance",
                                "signific": "H",
                                "rating": 10
                            },
                            {

                                "nature": "Medium level of resistance",
                                "description": "Medium level of resistance",
                                "signific": "M",
                                "rating": 7
                            },
                            {

                                "nature": "Minimal or no resistance",
                                "description": "Minimal or no resistance",
                                "signific": "L",
                                "rating": 3
                            },
                            {

                                "nature": "No idea",
                                "description": "No idea",
                                "signific": "H",
                                "rating": 10
                            }
                        ]
                    },
                    {

                        "name": "Morale Impact - Implications",
                        "description": "loren ipsum 17",

                        "assessmentValues": [
                            {

                                "nature": "Worsen morale - significantly",
                                "description": "Worsen morale - significantly",
                                "signific": "H",
                                "rating": 10
                            },
                            {

                                "nature": "Worsen morale - slightly",
                                "description": "Worsen morale - slightly",
                                "signific": "M",
                                "rating": 7
                            },
                            {

                                "nature": "Improve morale ",
                                "description": "Improve morale ",
                                "signific": "L",
                                "rating": 3
                            },
                            {

                                "nature": "No impact/neutral",
                                "description": "No impact/neutral",
                                "signific": "L",
                                "rating": 3
                            }
                        ]
                    },
                    {

                        "name": "Interdependencies",
                        "description": "loren ipsum 18",

                        "assessmentValues": [
                            {

                                "nature": "Numerous",
                                "description": "Numerous",
                                "signific": "H",
                                "rating": 10
                            },
                            {

                                "nature": "Several",
                                "description": "Several",
                                "signific": "M",
                                "rating": 7
                            },
                            {

                                "nature": "Very few",
                                "description": "Very few",
                                "signific": "L",
                                "rating": 3
                            },
                            {

                                "nature": "None",
                                "description": "None",
                                "signific": "L",
                                "rating": 3
                            },
                            {

                                "nature": "Don't know",
                                "description": "Don't know",
                                "signific": "H",
                                "rating": 10
                            }
                        ]
                    },
                    {

                        "name": "Challenge to absorb change ",
                        "description": "loren ipsum 19",

                        "assessmentValues": [
                            {

                                "nature": "Will not be able to cope",
                                "description": "Will not be able to cope",
                                "signific": "H",
                                "rating": 10
                            },
                            {

                                "nature": "Very challenging",
                                "description": "Very challenging",
                                "signific": "M",
                                "rating": 7
                            },
                            {

                                "nature": "With some difficulty",
                                "description": "With some difficulty",
                                "signific": "M",
                                "rating": 7
                            },
                            {

                                "nature": "Easy",
                                "description": "Easy",
                                "signific": "L",
                                "rating": 3
                            }
                        ]
                    }
                ]
            }
        ]
    },
    {

        "name": "Planned Implementation Approach",
        "assessmentTypes": [
            {

                "name": "Planned Implementation Approach",
                "description": "lorem ipsum 19",

                "assessmentSubTypes": [
                    {

                        "name": "Implementation Approach",
                        "description": "loren ipsum 20",

                        "assessmentValues": [
                            {

                                "nature": "Phased by Capability/Feature",
                                "description": "Phased by Capability/Feature",
                                "signific": "L",
                                "rating": 0
                            },
                            {

                                "nature": "Phased by Business Unit or Business Area",
                                "description": "Phased by Business Unit or Business Area",
                                "signific": "L",
                                "rating": 0
                            },
                            {

                                "nature": "Phased by Role",
                                "description": "Phased by Role",
                                "signific": "L",
                                "rating": 0
                            },
                            {

                                "nature": "Phased by Geography",
                                "description": "Phased by Geography",
                                "signific": "L",
                                "rating": 0
                            }
                        ]
                    }
                ]
            }
        ]
    },
    {

        "name": "Change Management Resourcing",
        "assessmentTypes": []
    }
];

function getId(firstId, items, searchValue, lookupKey) {
    for (let i = 0; i < items.length; i++) {
        if (items[i][lookupKey] === searchValue) {
            return firstId + i;
        }
    }

    return null;
}

module.exports = {
    up: async (queryInterface, Sequelize) => {
        let AssessmentSectionsRows = [];
        let AssessmentTypesRows = [];
        let AssessmentSubTypesRows = [];
        let AssessmentValuesRows = [];

        if (ratingMasterData && ratingMasterData.length) {
            // insert assessment sections
            AssessmentSectionsRows.push(...ratingMasterData.map(section => ({
                name: section.name,
                createdAt: new Date(),
                updatedAt: new Date(),
            })));

            let sectionId = 0;
            let typeId = 0;
            let subTypeId = 0;

            ratingMasterData.forEach(async (section, sectionIndex) => {
                if (section.assessmentTypes && section.assessmentTypes.length) {
                    // consider index +1 as inserted section id
                    sectionId++;

                    // insert assessment types
                    AssessmentTypesRows.push(...section.assessmentTypes.map(assessmentType => ({
                        name: assessmentType.name,
                        description: assessmentType.description,
                        assessmentSectionId: sectionId,
                        createdAt: new Date(),
                        updatedAt: new Date(),
                    })));

                    if (section.assessmentTypes && section.assessmentTypes.length) {
                        section.assessmentTypes.forEach(async (assessmentType, assessmentTypeIndex) => {
                            if (assessmentType && assessmentType.assessmentSubTypes && assessmentType.assessmentSubTypes.length) {
                                typeId++;

                                // insert assessment sub types
                                AssessmentSubTypesRows.push(...assessmentType.assessmentSubTypes.map(assessmentSubType => ({
                                    name: assessmentSubType.name,
                                    description: assessmentSubType.description,
                                    assessmentSectionId: sectionId,
                                    assessmentTypeId: typeId,
                                    createdAt: new Date(),
                                    updatedAt: new Date(),
                                })));

                                assessmentType.assessmentSubTypes.forEach(async (assessmentSubType, assessmentSubTypeIndex) => {
                                    subTypeId++;
                                    // insert assessment values
                                    AssessmentValuesRows.push(...assessmentSubType.assessmentValues.map(assessmentValue => ({
                                        nature: assessmentValue.nature,
                                        description: assessmentValue.description,
                                        signific: assessmentValue.signific,
                                        rating: assessmentValue.rating,
                                        assessmentSubTypeId: subTypeId,
                                        createdAt: new Date(),
                                        updatedAt: new Date(),
                                    })))
                                });
                            }
                        });
                    }
                }
            })
        }

        await queryInterface.bulkInsert("AssessmentSections", AssessmentSectionsRows);
        await queryInterface.bulkInsert("AssessmentTypes", AssessmentTypesRows);
        await queryInterface.bulkInsert("AssessmentSubTypes", AssessmentSubTypesRows);
        await queryInterface.bulkInsert("AssessmentValues", AssessmentValuesRows);
    },

    down: async (queryInterface, Sequelize) => {
        // queryInterface.sequelize.transaction(function (t) {
        //     var options = { raw: true, transaction: t }

        //     queryInterface.sequelize
        //         .query('SET FOREIGN_KEY_CHECKS = 0', null, options)
        //         .then(function () {
        //             return queryInterface.sequelize.query('truncate table \"ChangeAssessmentValues\" ', null, options)
        //         })
        //         .then(function () {
        //             return queryInterface.sequelize.query('truncate table \"AssessmentValues\" ', null, options)
        //         })
        //         .then(function () {
        //             return queryInterface.sequelize.query('truncate table \"AssessmentSubTypes\" ', null, options)
        //         })
        //         .then(function () {
        //             return queryInterface.sequelize.query('truncate table \"AssessmentTypes\" ', null, options)
        //         })
        //         .then(function () {
        //             return queryInterface.sequelize.query('truncate table \"AssessmentSections\" ', null, options)
        //         })
        //         .then(function () {
        //             return queryInterface.sequelize.query('SET FOREIGN_KEY_CHECKS = 1', null, options)
        //         })
        //         .then(function () {
        //             return t.commit()
        //         })
        // })

        await queryInterface.bulkDelete("AssessmentValues", null, {
            truncate: true,
            cascade: true,
            restartIdentity: true,
        });
        await queryInterface.bulkDelete("AssessmentSubTypes", null, {
            truncate: true,
            cascade: true,
            restartIdentity: true,
        });
        await queryInterface.bulkDelete("AssessmentTypes", null, {
            truncate: true,
            cascade: true,
            restartIdentity: true,
        });
        await queryInterface.bulkDelete("AssessmentSections", null, {
            truncate: true,
            cascade: true,
            restartIdentity: true,
        });

        queryInterface.sequelize.transaction(function (t) {
            var options = { raw: true, transaction: t }

            queryInterface.sequelize
                .query('ALTER SEQUENCE \"AssessmentSections_id_seq\" RESTART WITH 1', null, options)
        })
    },
};
