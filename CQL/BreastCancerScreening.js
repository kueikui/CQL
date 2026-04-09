[
  {
    library: {
      annotation: [
        {
          translatorOptions: "",
          type: "CqlToElmInfo",
        },
      ],
      identifier: {
        id: "BreastCancerScreening",
        version: "1.0.0",
      },
      schemaIdentifier: {
        id: "urn:hl7-org:elm",
        version: "r1",
      },
      usings: {
        def: [
          {
            localIdentifier: "System",
            uri: "urn:hl7-org:elm-types:r1",
          },
          {
            localIdentifier: "FHIR",
            uri: "http://hl7.org/fhir",
            version: "4.0.1",
          },
        ],
      },
      includes: {
        def: [
          {
            localIdentifier: "FHIRHelpers",
            path: "FHIRHelpers",
            version: "4.0.1",
          },
        ],
      },
      contexts: {
        def: [
          {
            name: "Patient",
          },
        ],
      },
      statements: {
        def: [
          {
            name: "Patient",
            context: "Patient",
            expression: {
              type: "SingletonFrom",
              operand: {
                dataType: "{http://hl7.org/fhir}Patient",
                templateId: "http://hl7.org/fhir/StructureDefinition/Patient",
                type: "Retrieve",
              },
            },
          },
          {
            name: "Need Breast examination",
            context: "Patient",
            accessLevel: "Public",
            expression: {
              type: "And",
              operand: [
                {
                  type: "And",
                  operand: [
                    {
                      type: "Equal",
                      operand: [
                        {
                          name: "ToString",
                          libraryName: "FHIRHelpers",
                          type: "FunctionRef",
                          operand: [
                            {
                              path: "gender",
                              type: "Property",
                              source: {
                                name: "Patient",
                                type: "ExpressionRef",
                              },
                            },
                          ],
                        },
                        {
                          valueType: "{urn:hl7-org:elm-types:r1}String",
                          value: "female",
                          type: "Literal",
                        },
                      ],
                    },
                    {
                      type: "Not",
                      operand: {
                        type: "IsNull",
                        operand: {
                          path: "birthDate",
                          type: "Property",
                          source: {
                            name: "Patient",
                            type: "ExpressionRef",
                          },
                        },
                      },
                    },
                  ],
                },
                {
                  type: "Greater",
                  operand: [
                    {
                      precision: "Year",
                      type: "CalculateAge",
                      operand: {
                        path: "birthDate.value",
                        type: "Property",
                        source: {
                          name: "Patient",
                          type: "ExpressionRef",
                        },
                      },
                    },
                    {
                      valueType: "{urn:hl7-org:elm-types:r1}Integer",
                      value: "30",
                      type: "Literal",
                    },
                  ],
                },
              ],
            },
          },
        ],
      },
    },
  },
];
