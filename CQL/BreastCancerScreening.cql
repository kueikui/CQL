library BreastCancerScreening version '1.0.0'
using FHIR version '4.0.1'
include FHIRHelpers version '4.0.1'

context Patient

define "Need Breast examination":
Patient.gender = 'female'
and Patient.birthDate is not null
and AgeInYears() > 30