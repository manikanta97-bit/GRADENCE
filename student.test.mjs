import assert from 'node:assert/strict'
import {newStudent,fromStudent,discovery,serializeStudent,institution} from './client/student.ts'
const doc = newStudent({uid:'student',displayName:'Student',email:'student@example.org',photoURL:null})
const {state} = fromStudent(doc)
assert.equal(state.profile.College,institution)
assert.equal(doc.onboardingCompleted,false)
assert.deepEqual(state.records,[])
Object.assign(state.profile,{Department:'CSE',Year:'Second',Semester:'3',CGPA:'8',Technical:'Python, python',Soft:'Speaking'})
state.records = discovery(state.profile)
assert.equal(state.records.length,2)
const update = serializeStudent(state)
assert.equal(update.onboardingCompleted,true)
for(const key of ['uid','email','createdAt','lastLogin','revision']) assert.ok(!(key in update))
assert.deepEqual(fromStudent({...doc,...update}).state.records,state.records)
assert.throws(()=>serializeStudent({...state,demo:true}),/Demo/)
state.profile.CGPA='11'
assert.throws(()=>serializeStudent(state),/CGPA/)
console.log('Profile mapping, onboarding, validation and demo isolation passed')
