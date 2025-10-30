import React from 'react';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import { ComponentPreviewer } from '@/components/custom/component-previewer';
import { Center } from '@/components/ui/center';
import { Text } from '@/components/ui/text';

export default function ComponentExamples() {
  return (
    <KeyboardAwareScrollView enableAutomaticScroll showsVerticalScrollIndicator={false} className='bg-background-0 flex-1 px-3 pb-6 web:flex-col md:max-w-[1230px] w-full mx-auto'>
      <ComponentPreviewer props={{}} title={"Basic"}>
  {(props) => {
    return (
          <Center className="bg-primary-500 h-[150px] w-[250px]">
            <Text className="text-typography-0 font-bold">This is the center.</Text>
          </Center>
        )
  }}
</ComponentPreviewer>
    </KeyboardAwareScrollView>
  );
}
