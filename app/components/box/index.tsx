import React from 'react';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import { ComponentPreviewer } from '@/components/custom/component-previewer';
import { Box } from '@/components/ui/box';
import { Text } from '@/components/ui/text';

export default function ComponentExamples() {
  return (
    <KeyboardAwareScrollView enableAutomaticScroll showsVerticalScrollIndicator={false} className='bg-background-0 flex-1 px-3 pb-6 web:flex-col md:max-w-[1230px] w-full mx-auto'>
      <ComponentPreviewer props={{}} title={"Basic"}>
  {(props) => {
    return (
        <Box className="bg-primary-500 p-5">
          <Text className="text-typography-0">This is the Box</Text>
        </Box>
      )
  }}
</ComponentPreviewer>
    </KeyboardAwareScrollView>
  );
}
