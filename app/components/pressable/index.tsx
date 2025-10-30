import React from 'react';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import { ComponentPreviewer } from '@/components/custom/component-previewer';
import { Pressable } from '@/components/ui/pressable';
import { Text } from '@/components/ui/text';
import { Box } from '@/components/ui/box';
import { VStack } from '@/components/ui/vstack';

export default function ComponentExamples() {
  return (
    <KeyboardAwareScrollView enableAutomaticScroll showsVerticalScrollIndicator={false} className='bg-background-0 flex-1 px-3 pb-6 web:flex-col md:max-w-[1230px] w-full mx-auto'>
      <ComponentPreviewer props={{}} title={"Basic"}>
  {(props) => {
    return (
        <Pressable
          onPress={() => console.log("Hello")}
          className="p-5 bg-primary-500"
        >
          <Text className="text-typography-0">Press me</Text>
        </Pressable>
      )
  }}
</ComponentPreviewer>

      <ComponentPreviewer props={{}} title={"Pressable child elements according to its states"}>
  {(props) => {
    return (
        <Pressable className="p-16 bg-primary-500">
          {({ pressed }) => (
            <Text className={pressed ? 'text-pink-400' : 'text-amber-400'}>
              PRESSABLE
            </Text>
          )}
        </Pressable>
      );
  }}
</ComponentPreviewer>
    </KeyboardAwareScrollView>
  );
}
