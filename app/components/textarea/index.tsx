import React from 'react';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import { ComponentPreviewer } from '@/components/custom/component-previewer';
import { Textarea, TextareaInput } from '@/components/ui/textarea';
import { FormControl, FormControlError, FormControlHelper, FormControlHelperText, FormControlLabel, FormControlLabelText } from '@/components/ui/form-control';

export default function ComponentExamples() {
  return (
    <KeyboardAwareScrollView enableAutomaticScroll showsVerticalScrollIndicator={false} className='bg-background-0 flex-1 px-3 pb-6 web:flex-col md:max-w-[1230px] w-full mx-auto'>
      <ComponentPreviewer props={{
  "size": {
    "control": {
      "type": "select"
    },
    "options": [
      "sm",
      "md",
      "lg",
      "xl"
    ],
    "defaultValue": "md"
  },
  "isReadOnly": {
    "control": {
      "type": "boolean"
    },
    "defaultValue": false
  },
  "isInvalid": {
    "control": {
      "type": "boolean"
    },
    "defaultValue": false
  },
  "isDisabled": {
    "control": {
      "type": "boolean"
    },
    "defaultValue": false
  }
}} title={"Basic"}>
  {(props) => {
    return (
        <Textarea
          size={props.size}
          isReadOnly={props.isReadOnly}
          isInvalid={props.isInvalid}
          isDisabled={props.isDisabled}
          className="w-64"
        >
          <TextareaInput placeholder="Your text goes here..." />
        </Textarea>
      )
  }}
</ComponentPreviewer>

      <ComponentPreviewer props={{}} title={"FormControl"}>
  {(props) => {
    return (
        <FormControl size="sm" className="max-w-[200px] w-full">
              <FormControlLabel>
                <FormControlLabelText>
                  Write with me
                </FormControlLabelText>
              </FormControlLabel>
              <Textarea>
                <TextareaInput placeholder='Once upon a time...'/>
              </Textarea>
              <FormControlHelper>
                <FormControlHelperText>
                  Start your story
                </FormControlHelperText>
              </FormControlHelper>
            </FormControl>
      );
  }}
</ComponentPreviewer>
    </KeyboardAwareScrollView>
  );
}
